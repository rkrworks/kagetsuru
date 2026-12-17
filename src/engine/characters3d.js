import * as THREE from 'three';

// ============================================================================
// KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
// Character, Boss, Enemy & NPC Articulated 3D Rigs + Blended Animation Engine
// ============================================================================

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function dampAngle(current, target, lambda, dt) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * (1 - Math.exp(-lambda * dt));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// ============================================================================
// Rig Resource Tracker, Material Factory & Hit-Flash Controller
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
    const mat = new THREE.MeshStandardMaterial(opts);
    return trackMat(mat, allowFlash);
  }

  function physMat(opts, allowFlash = true) {
    const mat = new THREE.MeshPhysicalMaterial(opts);
    return trackMat(mat, allowFlash);
  }

  function basicMat(opts) {
    const mat = new THREE.MeshBasicMaterial(opts);
    return trackMat(mat, false);
  }

  function makeMesh(geo, mat, opts = {}) {
    trackGeo(geo);
    if (!materials.has(mat)) trackMat(mat, !mat.transparent && mat.isMeshStandardMaterial);
    const mesh = new THREE.Mesh(geo, mat);
    const cast = opts.castShadow !== undefined ? opts.castShadow : !mat.transparent;
    const recv = opts.receiveShadow !== undefined ? opts.receiveShadow : !mat.transparent;
    mesh.castShadow = cast;
    mesh.receiveShadow = recv;
    if (opts.pos) mesh.position.set(opts.pos[0], opts.pos[1], opts.pos[2]);
    if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    if (opts.scale) {
      if (Array.isArray(opts.scale)) mesh.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
      else mesh.scale.setScalar(opts.scale);
    }
    if (opts.name) mesh.name = opts.name;
    return mesh;
  }

  const flashColor = new THREE.Color(0xfff0e6);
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
        e.mat.emissiveIntensity = Math.max(e.baseIntensity, a * 2.1);
      }
    }
  }

  function updateBaseEmissive(mat, colorHex, intensity) {
    mat.emissive.setHex(colorHex);
    mat.emissiveIntensity = intensity;
    for (let i = 0; i < flashEntries.length; i++) {
      if (flashEntries[i].mat === mat) {
        flashEntries[i].baseEmissive.setHex(colorHex);
        flashEntries[i].baseIntensity = intensity;
        break;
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
    setHitFlash,
    updateBaseEmissive,
    dispose,
    textures,
  };
}

// ============================================================================
// Dynamic Glowing Weapon Slash Trail Ribbon
// ============================================================================

function createSlashTrail(ctx, parentGroup, maxSamples = 16) {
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

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  ctx.trackGeo(geo);

  const mat = ctx.basicMat({
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.name = 'weaponSlashTrail';
  parentGroup.add(mesh);

  const history = [];
  const headColor = new THREE.Color(0xffe6a8);
  const tailColor = new THREE.Color(0xff7722);
  let active = false;
  let fade = 0;

  function setPalette(headHex, tailHex) {
    headColor.setHex(headHex);
    tailColor.setHex(tailHex);
  }

  function reset() {
    history.length = 0;
    mesh.visible = false;
    fade = 0;
  }

  function update(isActive, tipWorld, baseWorld, dt) {
    if (isActive && !active) {
      history.length = 0;
    }
    active = isActive;

    if (isActive) {
      fade = Math.min(1, fade + dt * 16);
      const localTip = parentGroup.worldToLocal(_v1.copy(tipWorld)).clone();
      const localBase = parentGroup.worldToLocal(_v2.copy(baseWorld)).clone();
      history.unshift({ tip: localTip, base: localBase });
      if (history.length > maxSamples) history.pop();
    } else {
      fade = Math.max(0, fade - dt * 9);
      if (fade <= 0.01) {
        history.length = 0;
        mesh.visible = false;
        return;
      }
      if (history.length > 2) history.pop();
    }

    if (history.length < 2) {
      mesh.visible = false;
      return;
    }

    mesh.visible = true;
    const count = history.length;
    const posAttr = geo.attributes.position;
    const colAttr = geo.attributes.color;

    for (let i = 0; i < maxSamples; i++) {
      const idx = Math.min(i, count - 1);
      const sample = history[idx];
      const t = i / Math.max(1, count - 1);
      const intensity = Math.pow(Math.max(0, 1 - t), 1.6) * fade;

      const r = lerp(headColor.r, tailColor.r, t) * intensity;
      const g = lerp(headColor.g, tailColor.g, t) * intensity;
      const b = lerp(headColor.b, tailColor.b, t) * intensity;

      const vIdx = i * 2;
      posAttr.setXYZ(vIdx, sample.tip.x, sample.tip.y, sample.tip.z);
      posAttr.setXYZ(vIdx + 1, sample.base.x, sample.base.y, sample.base.z);

      colAttr.setXYZ(vIdx, r, g, b);
      colAttr.setXYZ(vIdx + 1, r * 0.45, g * 0.45, b * 0.45);
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    geo.setDrawRange(0, (count - 1) * 6);
  }

  return { mesh, setPalette, update, reset };
}

// ============================================================================
// Reusable Weapon & Armor Part Builders
// ============================================================================

function createKatana(ctx, opts = {}) {
  const {
    bladeLength = 1.02,
    bladeWidth = 0.032,
    hiltLength = 0.27,
    curvature = 0.045,
    bladeColor = 0x1a1e28,
    edgeColor = 0xd8b464,
    edgeEmissive = 0x553b10,
    edgeEmissiveIntensity = 0.45,
    tsubaColor = 0xc99c3e,
    hiltColor = 0x7c141c,
    wrapColor = 0x1a1215,
  } = opts;

  const group = new THREE.Group();
  group.name = 'katana';

  const hiltMat = ctx.stdMat({ color: hiltColor, roughness: 0.72, metalness: 0.1 });
  const wrapMat = ctx.stdMat({ color: wrapColor, roughness: 0.85, metalness: 0.05 });
  const metalGold = ctx.stdMat({ color: tsubaColor, roughness: 0.3, metalness: 0.88 });
  const spineMat = ctx.physMat({
    color: bladeColor,
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.5,
  });
  const edgeMat = ctx.stdMat({
    color: edgeColor,
    metalness: 0.92,
    roughness: 0.14,
    emissive: edgeEmissive,
    emissiveIntensity: edgeEmissiveIntensity,
  });

  // Hilt (tsuka) extends along -Y from grip center, blade along +Y
  const hilt = ctx.makeMesh(new THREE.CylinderGeometry(0.015, 0.013, hiltLength, 8), hiltMat, {
    pos: [0, -hiltLength * 0.5, 0],
  });
  group.add(hilt);

  // Tsuka-ito diamond wrap bands
  const wrapCount = 6;
  for (let i = 0; i < wrapCount; i++) {
    const y = -0.025 - (i / wrapCount) * (hiltLength - 0.04);
    const band = ctx.makeMesh(new THREE.TorusGeometry(0.0155, 0.0032, 6, 10), wrapMat, {
      pos: [0, y, 0],
      rot: [Math.PI * 0.5 + (i % 2 === 0 ? 0.22 : -0.22), 0, 0],
    });
    group.add(band);
  }

  // Pommel (kashira) & collar (fuchi)
  group.add(ctx.makeMesh(new THREE.CylinderGeometry(0.016, 0.014, 0.02, 8), metalGold, { pos: [0, -hiltLength, 0] }));
  group.add(ctx.makeMesh(new THREE.CylinderGeometry(0.017, 0.016, 0.018, 8), metalGold, { pos: [0, -0.008, 0] }));

  // Circular guard (tsuba)
  const tsuba = ctx.makeMesh(new THREE.CylinderGeometry(0.046, 0.046, 0.009, 16), metalGold, {
    pos: [0, 0.005, 0],
  });
  tsuba.scale.set(1, 1, 0.84);
  group.add(tsuba);

  // Habaki blade collar
  group.add(ctx.makeMesh(new THREE.BoxGeometry(0.014, 0.028, 0.032), metalGold, { pos: [0, 0.024, 0] }));

  // Segmented curved blade (mune spine + hamon edge)
  const segs = 6;
  const segLen = bladeLength / segs;
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const tm = (t0 + t1) * 0.5;
    const zCurve = curvature * tm * tm;
    const slope = (2 * curvature * tm) / bladeLength;
    const taper = 1 - tm * 0.42;
    const w = bladeWidth * taper;
    const y = 0.035 + tm * bladeLength;

    const spine = ctx.makeMesh(
      new THREE.BoxGeometry(0.0075 * taper, segLen * 1.03, w * 0.62),
      spineMat,
      { pos: [0, y, zCurve - w * 0.16], rot: [-Math.atan(slope), 0, 0] }
    );
    const edge = ctx.makeMesh(
      new THREE.BoxGeometry(0.0038 * taper, segLen * 1.03, w * 0.44),
      edgeMat,
      { pos: [0, y, zCurve + w * 0.28], rot: [-Math.atan(slope), 0, 0] }
    );
    group.add(spine, edge);
  }

  // Kissaki sharp point
  const tipZ = curvature;
  const tipY = 0.035 + bladeLength;
  const kissaki = ctx.makeMesh(new THREE.ConeGeometry(bladeWidth * 0.28, 0.075, 4), edgeMat, {
    pos: [0, tipY + 0.032, tipZ + 0.004],
    rot: [-0.08, Math.PI * 0.25, 0],
    scale: [0.35, 1, 1],
  });
  group.add(kissaki);

  const bladeBase = new THREE.Object3D();
  bladeBase.position.set(0, 0.06, 0.01);
  const bladeTip = new THREE.Object3D();
  bladeTip.position.set(0, tipY + 0.065, tipZ + 0.008);
  group.add(bladeBase, bladeTip);

  return { group, bladeBase, bladeTip, edgeMat, spineMat };
}

function createScabbard(ctx, opts = {}) {
  const {
    length = 1.04,
    curvature = 0.042,
    lacquerColor = 0x111218,
    trimColor = 0xc99c3e,
    cordColor = 0x8e1720,
  } = opts;

  const group = new THREE.Group();
  group.name = 'scabbard';
  const sayaMat = ctx.physMat({
    color: lacquerColor,
    metalness: 0.25,
    roughness: 0.24,
    clearcoat: 0.75,
  });
  const trimMat = ctx.stdMat({ color: trimColor, metalness: 0.85, roughness: 0.28 });
  const cordMat = ctx.stdMat({ color: cordColor, roughness: 0.82, metalness: 0.05 });

  const segs = 5;
  const segLen = length / segs;
  for (let i = 0; i < segs; i++) {
    const tm = (i + 0.5) / segs;
    const zCurve = curvature * tm * tm;
    const slope = (2 * curvature * tm) / length;
    const seg = ctx.makeMesh(new THREE.BoxGeometry(0.022, segLen * 1.04, 0.044), sayaMat, {
      pos: [0, -tm * length, zCurve],
      rot: [Math.atan(slope), 0, 0],
    });
    group.add(seg);
  }
  // Mouth (koiguchi) and tip cap (kojiri)
  group.add(ctx.makeMesh(new THREE.BoxGeometry(0.026, 0.024, 0.048), trimMat, { pos: [0, -0.01, 0] }));
  group.add(ctx.makeMesh(new THREE.BoxGeometry(0.024, 0.032, 0.045), trimMat, { pos: [0, -length, curvature] }));
  // Sageo cord wrap
  group.add(ctx.makeMesh(new THREE.BoxGeometry(0.029, 0.075, 0.052), cordMat, { pos: [0, -0.22, curvature * 0.05] }));

  return group;
}

function createSode(ctx, armorMat, trimMat, laceMat, side = 1, scale = 1) {
  const sode = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const w = (0.14 + i * 0.018) * scale;
    const h = 0.052 * scale;
    const plate = ctx.makeMesh(new THREE.BoxGeometry(0.024 * scale, h, w), armorMat, {
      pos: [side * (0.045 + i * 0.012) * scale, -i * 0.048 * scale, 0],
      rot: [0, 0, -side * (0.28 + i * 0.08)],
    });
    const trim = ctx.makeMesh(new THREE.BoxGeometry(0.027 * scale, 0.008 * scale, w * 1.02), trimMat, {
      pos: [side * (0.045 + i * 0.012) * scale, -i * 0.048 * scale - h * 0.42, 0],
      rot: [0, 0, -side * (0.28 + i * 0.08)],
    });
    const lace = ctx.makeMesh(new THREE.BoxGeometry(0.028 * scale, 0.011 * scale, w * 0.72), laceMat, {
      pos: [side * (0.045 + i * 0.012) * scale, -i * 0.048 * scale + h * 0.35, 0],
      rot: [0, 0, -side * (0.28 + i * 0.08)],
    });
    sode.add(plate, trim, lace);
  }
  return sode;
}

function createKasaHat(ctx, radius = 0.36, height = 0.14, mat, rimMat = null) {
  const g = new THREE.Group();
  const cone = ctx.makeMesh(new THREE.ConeGeometry(radius, height, 20, 1, false), mat, {
    pos: [0, height * 0.5, 0],
  });
  g.add(cone);
  if (rimMat) {
    const rim = ctx.makeMesh(new THREE.TorusGeometry(radius * 0.99, 0.012, 8, 24), rimMat, {
      pos: [0, 0.004, 0],
      rot: [Math.PI * 0.5, 0, 0],
    });
    g.add(rim);
  }
  return g;
}

function createGearMesh(ctx, outerRadius, teeth, thickness, mat, hubMat) {
  const gear = new THREE.Group();
  const disc = ctx.makeMesh(
    new THREE.CylinderGeometry(outerRadius * 0.82, outerRadius * 0.82, thickness, 16),
    mat,
    { rot: [Math.PI * 0.5, 0, 0] }
  );
  const rim = ctx.makeMesh(
    new THREE.TorusGeometry(outerRadius * 0.74, thickness * 0.45, 8, 20),
    mat
  );
  const hub = ctx.makeMesh(
    new THREE.CylinderGeometry(outerRadius * 0.24, outerRadius * 0.24, thickness * 1.45, 12),
    hubMat || mat,
    { rot: [Math.PI * 0.5, 0, 0] }
  );
  gear.add(disc, rim, hub);
  const toothW = (Math.PI * 2 * outerRadius * 0.45) / teeth;
  const toothH = outerRadius * 0.24;
  for (let i = 0; i < teeth; i++) {
    const ang = (i / teeth) * Math.PI * 2;
    const t = ctx.makeMesh(new THREE.BoxGeometry(toothW, toothH, thickness * 0.92), mat, {
      pos: [Math.cos(ang) * outerRadius * 0.9, Math.sin(ang) * outerRadius * 0.9, 0],
      rot: [0, 0, ang - Math.PI * 0.5],
    });
    gear.add(t);
  }
  return gear;
}

function createPaperLantern(ctx, colorHex = 0x66ccff, lightIntensity = 1.6, scale = 1) {
  const g = new THREE.Group();
  const capMat = ctx.stdMat({ color: 0x1d1a1a, roughness: 0.6, metalness: 0.5 });
  const paperMat = ctx.stdMat({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 1.65,
    roughness: 0.4,
    metalness: 0.0,
    transparent: true,
    opacity: 0.92,
  }, false);

  const body = ctx.makeMesh(new THREE.SphereGeometry(0.11 * scale, 12, 10), paperMat, {
    scale: [0.88, 1.25, 0.88],
    castShadow: false,
    receiveShadow: false,
  });
  const topCap = ctx.makeMesh(new THREE.CylinderGeometry(0.055 * scale, 0.068 * scale, 0.025 * scale, 10), capMat, {
    pos: [0, 0.135 * scale, 0],
  });
  const botCap = ctx.makeMesh(new THREE.CylinderGeometry(0.065 * scale, 0.052 * scale, 0.025 * scale, 10), capMat, {
    pos: [0, -0.135 * scale, 0],
  });
  const glow = ctx.makeMesh(
    new THREE.SphereGeometry(0.16 * scale, 10, 8),
    ctx.basicMat({
      color: colorHex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    { castShadow: false, receiveShadow: false }
  );
  const light = new THREE.PointLight(colorHex, lightIntensity, 5.5 * scale, 1.8);
  light.position.set(0, 0, 0);

  g.add(body, topCap, botCap, glow, light);
  return { group: g, light, paperMat, glow };
}

function createNaginata(ctx, opts = {}) {
  const {
    shaftLength = 1.65,
    bladeLength = 0.62,
    shaftColor = 0x221a16,
    bladeColor = 0xcfd6e2,
    emissive = 0x000000,
    emissiveIntensity = 0,
    trimColor = 0xc99c3e,
  } = opts;

  const g = new THREE.Group();
  const shaftMat = ctx.stdMat({ color: shaftColor, roughness: 0.65, metalness: 0.25 });
  const trimMat = ctx.stdMat({ color: trimColor, roughness: 0.3, metalness: 0.88 });
  const bladeMat = ctx.physMat({
    color: bladeColor,
    metalness: 0.9,
    roughness: 0.16,
    clearcoat: 0.5,
    emissive,
    emissiveIntensity,
  });

  g.add(ctx.makeMesh(new THREE.CylinderGeometry(0.018, 0.02, shaftLength, 8), shaftMat, {
    pos: [0, shaftLength * 0.2, 0],
  }));
  const topY = shaftLength * 0.7;
  g.add(ctx.makeMesh(new THREE.CylinderGeometry(0.028, 0.024, 0.07, 8), trimMat, { pos: [0, topY, 0] }));
  g.add(ctx.makeMesh(new THREE.ConeGeometry(0.024, 0.08, 6), trimMat, {
    pos: [0, -shaftLength * 0.32, 0],
    rot: [Math.PI, 0, 0],
  }));

  // Sweeping curved glaive blade
  for (let i = 0; i < 4; i++) {
    const t = (i + 0.5) / 4;
    const zOff = 0.07 * t * t;
    const w = 0.055 * (1 - t * 0.35);
    g.add(ctx.makeMesh(new THREE.BoxGeometry(0.011, (bladeLength / 4) * 1.08, w), bladeMat, {
      pos: [0, topY + 0.04 + t * bladeLength, zOff],
      rot: [-0.14 * t, 0, 0],
    }));
  }
  g.add(ctx.makeMesh(new THREE.ConeGeometry(0.028, 0.14, 4), bladeMat, {
    pos: [0, topY + 0.04 + bladeLength + 0.055, 0.082],
    rot: [-0.22, Math.PI * 0.25, 0],
    scale: [0.38, 1, 1],
  }));

  const bladeBase = new THREE.Object3D();
  bladeBase.position.set(0, topY + 0.05, 0);
  const bladeTip = new THREE.Object3D();
  bladeTip.position.set(0, topY + bladeLength + 0.14, 0.09);
  g.add(bladeBase, bladeTip);

  return { group: g, bladeBase, bladeTip, bladeMat };
}

function createKanabo(ctx, length = 1.85) {
  const g = new THREE.Group();
  const ironMat = ctx.stdMat({ color: 0x262830, metalness: 0.82, roughness: 0.42 });
  const studMat = ctx.stdMat({ color: 0x5c6270, metalness: 0.9, roughness: 0.28 });
  const magmaMat = ctx.stdMat({
    color: 0xff5511,
    emissive: 0xff3b08,
    emissiveIntensity: 0.9,
    roughness: 0.35,
  });

  // Handle + tapering octagonal iron club
  g.add(ctx.makeMesh(new THREE.CylinderGeometry(0.042, 0.036, length * 0.34, 8), ironMat, {
    pos: [0, -length * 0.12, 0],
  }));
  const headLen = length * 0.68;
  g.add(ctx.makeMesh(new THREE.CylinderGeometry(0.115, 0.052, headLen, 8), ironMat, {
    pos: [0, length * 0.36, 0],
  }));
  g.add(ctx.makeMesh(new THREE.SphereGeometry(0.115, 10, 8), ironMat, {
    pos: [0, length * 0.7, 0],
  }));

  // Molten rings
  for (let r = 0; r < 3; r++) {
    const ry = length * (0.22 + r * 0.2);
    const rad = lerp(0.068, 0.112, r / 2);
    g.add(ctx.makeMesh(new THREE.TorusGeometry(rad, 0.012, 6, 12), magmaMat, {
      pos: [0, ry, 0],
      rot: [Math.PI * 0.5, 0, 0],
    }));
  }

  // Iron studs
  for (let row = 0; row < 5; row++) {
    const t = row / 4;
    const y = length * (0.14 + t * 0.52);
    const rad = lerp(0.06, 0.114, t);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + row * 0.52;
      g.add(ctx.makeMesh(new THREE.ConeGeometry(0.022, 0.055, 5), studMat, {
        pos: [Math.cos(a) * (rad + 0.018), y, Math.sin(a) * (rad + 0.018)],
        rot: [0, -a, -Math.PI * 0.5],
      }));
    }
  }

  const bladeBase = new THREE.Object3D();
  bladeBase.position.set(0, length * 0.15, 0);
  const bladeTip = new THREE.Object3D();
  bladeTip.position.set(0, length * 0.78, 0);
  g.add(bladeBase, bladeTip);

  return { group: g, bladeBase, bladeTip, magmaMat };
}

// ============================================================================
// Humanoid Hierarchical Skeleton Factory
// ============================================================================

function createHumanoidSkeleton(scale = 1, proportions = {}) {
  const p = {
    hipY: (proportions.hipY ?? 0.96) * scale,
    torsoY: (proportions.torsoY ?? 0.14) * scale,
    chestY: (proportions.chestY ?? 0.24) * scale,
    neckY: (proportions.neckY ?? 0.23) * scale,
    headY: (proportions.headY ?? 0.09) * scale,
    shoulderX: (proportions.shoulderX ?? 0.21) * scale,
    shoulderY: (proportions.shoulderY ?? 0.16) * scale,
    upperArmLen: (proportions.upperArmLen ?? 0.28) * scale,
    forearmLen: (proportions.forearmLen ?? 0.26) * scale,
    hipX: (proportions.hipX ?? 0.11) * scale,
    thighLen: (proportions.thighLen ?? 0.44) * scale,
    shinLen: (proportions.shinLen ?? 0.43) * scale,
  };

  const root = new THREE.Group();
  root.name = 'root';

  const hips = new THREE.Group();
  hips.name = 'hips';
  hips.position.set(0, p.hipY, 0);
  root.add(hips);

  const torso = new THREE.Group();
  torso.name = 'torso';
  torso.position.set(0, p.torsoY, 0);
  hips.add(torso);

  const chest = new THREE.Group();
  chest.name = 'chest';
  chest.position.set(0, p.chestY, 0);
  torso.add(chest);

  const neck = new THREE.Group();
  neck.name = 'neck';
  neck.position.set(0, p.neckY, 0);
  chest.add(neck);

  const head = new THREE.Group();
  head.name = 'head';
  head.position.set(0, p.headY, 0);
  neck.add(head);

  // Left arm
  const leftShoulder = new THREE.Group();
  leftShoulder.name = 'leftShoulder';
  leftShoulder.position.set(-p.shoulderX, p.shoulderY, 0);
  chest.add(leftShoulder);

  const leftUpperArm = new THREE.Group();
  leftUpperArm.name = 'leftUpperArm';
  leftShoulder.add(leftUpperArm);

  const leftForearm = new THREE.Group();
  leftForearm.name = 'leftForearm';
  leftForearm.position.set(0, -p.upperArmLen, 0);
  leftUpperArm.add(leftForearm);

  const leftHand = new THREE.Group();
  leftHand.name = 'leftHand';
  leftHand.position.set(0, -p.forearmLen, 0);
  leftForearm.add(leftHand);

  // Right arm
  const rightShoulder = new THREE.Group();
  rightShoulder.name = 'rightShoulder';
  rightShoulder.position.set(p.shoulderX, p.shoulderY, 0);
  chest.add(rightShoulder);

  const rightUpperArm = new THREE.Group();
  rightUpperArm.name = 'rightUpperArm';
  rightShoulder.add(rightUpperArm);

  const rightForearm = new THREE.Group();
  rightForearm.name = 'rightForearm';
  rightForearm.position.set(0, -p.upperArmLen, 0);
  rightUpperArm.add(rightForearm);

  const rightHand = new THREE.Group();
  rightHand.name = 'rightHand';
  rightHand.position.set(0, -p.forearmLen, 0);
  rightForearm.add(rightHand);

  // Legs
  const leftThigh = new THREE.Group();
  leftThigh.name = 'leftThigh';
  leftThigh.position.set(-p.hipX, -0.02 * scale, 0);
  hips.add(leftThigh);

  const leftShin = new THREE.Group();
  leftShin.name = 'leftShin';
  leftShin.position.set(0, -p.thighLen, 0);
  leftThigh.add(leftShin);

  const leftFoot = new THREE.Group();
  leftFoot.name = 'leftFoot';
  leftFoot.position.set(0, -p.shinLen, 0);
  leftShin.add(leftFoot);

  const rightThigh = new THREE.Group();
  rightThigh.name = 'rightThigh';
  rightThigh.position.set(p.hipX, -0.02 * scale, 0);
  hips.add(rightThigh);

  const rightShin = new THREE.Group();
  rightShin.name = 'rightShin';
  rightShin.position.set(0, -p.thighLen, 0);
  rightThigh.add(rightShin);

  const rightFoot = new THREE.Group();
  rightFoot.name = 'rightFoot';
  rightFoot.position.set(0, -p.shinLen, 0);
  rightShin.add(rightFoot);

  return {
    root,
    hips,
    torso,
    chest,
    neck,
    head,
    leftShoulder,
    leftUpperArm,
    leftForearm,
    leftHand,
    rightShoulder,
    rightUpperArm,
    rightForearm,
    rightHand,
    leftThigh,
    leftShin,
    leftFoot,
    rightThigh,
    rightShin,
    rightFoot,
    baseHipY: p.hipY,
    proportions: p,
  };
}

const JOINT_KEYS = [
  'hips',
  'torso',
  'chest',
  'neck',
  'head',
  'leftShoulder',
  'leftUpperArm',
  'leftForearm',
  'leftHand',
  'rightShoulder',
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

function blendSkeletonPose(skel, pose, blendSpeed, dt) {
  for (let i = 0; i < JOINT_KEYS.length; i++) {
    const key = JOINT_KEYS[i];
    const joint = skel[key];
    if (!joint) continue;
    const t = pose[key];
    const tx = t ? (t[0] || 0) : 0;
    const ty = t ? (t[1] || 0) : 0;
    const tz = t ? (t[2] || 0) : 0;
    joint.rotation.x = dampAngle(joint.rotation.x, tx, blendSpeed, dt);
    joint.rotation.y = dampAngle(joint.rotation.y, ty, blendSpeed, dt);
    joint.rotation.z = dampAngle(joint.rotation.z, tz, blendSpeed, dt);
  }
  const hipY = skel.baseHipY + (pose.hipOffsetY || 0);
  const hipZ = pose.hipOffsetZ || 0;
  const hipX = pose.hipOffsetX || 0;
  skel.hips.position.y = damp(skel.hips.position.y, hipY, blendSpeed, dt);
  skel.hips.position.z = damp(skel.hips.position.z, hipZ, blendSpeed, dt);
  skel.hips.position.x = damp(skel.hips.position.x, hipX, blendSpeed, dt);
}

function addGaitToPose(pose, phase, amp, forwardLean = 0.08) {
  const s = Math.sin(phase);
  const c = Math.cos(phase);
  const leftSwing = Math.max(0, s);
  const rightSwing = Math.max(0, -s);

  pose.hipOffsetY = (pose.hipOffsetY || 0) - Math.abs(s) * 0.048 * amp + 0.018 * amp;
  pose.hips = [0, -s * 0.14 * amp, c * 0.03 * amp];
  pose.torso = [forwardLean * amp, s * 0.18 * amp, -c * 0.025 * amp];

  // Grounded stride: knee bends cleanly on swing phase, plants on stance
  pose.leftThigh = [-s * 0.62 * amp, 0, 0];
  pose.leftShin = [leftSwing * 0.72 * amp + 0.08 * amp, 0, 0];
  pose.leftFoot = [-leftSwing * 0.25 * amp + Math.max(0, -s) * 0.2 * amp, 0, 0];

  pose.rightThigh = [s * 0.62 * amp, 0, 0];
  pose.rightShin = [rightSwing * 0.72 * amp + 0.08 * amp, 0, 0];
  pose.rightFoot = [-rightSwing * 0.25 * amp + Math.max(0, s) * 0.2 * amp, 0, 0];

  pose.leftUpperArm = [s * 0.48 * amp, 0, 0.12];
  pose.leftForearm = [-0.35 - rightSwing * 0.3 * amp, 0, 0];
  pose.rightUpperArm = [-s * 0.35 * amp, 0, -0.16];
  pose.rightForearm = [-0.42 - leftSwing * 0.2 * amp, 0, 0];
}

// ============================================================================
// 1. PROTAGONIST: KAGENORI (~1.85m Tall Dark-Fantasy Samurai)
// ============================================================================

export function createKagenoriRig() {
  const ctx = createRigContext();
  const skel = createHumanoidSkeleton(1.0, {
    hipY: 0.96,
    torsoY: 0.14,
    chestY: 0.24,
    neckY: 0.23,
    headY: 0.09,
    shoulderX: 0.22,
    shoulderY: 0.17,
    upperArmLen: 0.28,
    forearmLen: 0.26,
    hipX: 0.11,
    thighLen: 0.45,
    shinLen: 0.44,
  });

  // --- Materials ---
  const obsidianArmor = ctx.physMat({
    color: 0x151820,
    metalness: 0.62,
    roughness: 0.26,
    clearcoat: 0.72,
    clearcoatRoughness: 0.18,
  });
  const darkSteel = ctx.stdMat({ color: 0x262b36, metalness: 0.78, roughness: 0.34 });
  const goldTrim = ctx.stdMat({ color: 0xd4a64a, metalness: 0.9, roughness: 0.26 });
  const crimsonLace = ctx.stdMat({ color: 0x991924, roughness: 0.78, metalness: 0.08 });
  const charcoalCloth = ctx.stdMat({ color: 0x1c1e24, roughness: 0.9, metalness: 0.04 });
  const innerCloth = ctx.stdMat({ color: 0x28262e, roughness: 0.88, metalness: 0.04 });
  const ashMaskMat = ctx.physMat({
    color: 0xe8e4dc,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.58,
    clearcoatRoughness: 0.24,
  });
  const sootCrackMat = ctx.stdMat({ color: 0x1a1718, roughness: 0.95, metalness: 0.0 });
  const emberEyeMat = ctx.stdMat({
    color: 0xff9a3c,
    emissive: 0xff6218,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  }, false);
  const scarfMat = ctx.stdMat({
    color: 0x9e1620,
    roughness: 0.82,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const sandalMat = ctx.stdMat({ color: 0x6b5842, roughness: 0.92, metalness: 0.0 });

  // --- Pelvis / Obi Sash / Kusazuri Hanging Tassets ---
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.16, 0.17, 0.15, 10), charcoalCloth));
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.172, 0.176, 0.075, 12), crimsonLace, {
    pos: [0, 0.045, 0],
  }));
  skel.hips.add(ctx.makeMesh(new THREE.TorusGeometry(0.172, 0.012, 8, 16), goldTrim, {
    pos: [0, 0.045, 0],
    rot: [Math.PI * 0.5, 0, 0],
  }));

  const kusazuri = [];
  const tassetConfigs = [
    { pos: [-0.11, -0.02, 0.13], rot: [0.12, -0.25, 0] },
    { pos: [0.11, -0.02, 0.13], rot: [0.12, 0.25, 0] },
    { pos: [-0.18, -0.02, 0.0], rot: [0, 0, 0.16] },
    { pos: [0.18, -0.02, 0.0], rot: [0, 0, -0.16] },
    { pos: [0, -0.02, -0.15], rot: [-0.12, 0, 0] },
  ];
  for (let i = 0; i < tassetConfigs.length; i++) {
    const cfg = tassetConfigs[i];
    const pivot = new THREE.Group();
    pivot.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    pivot.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    for (let tier = 0; tier < 3; tier++) {
      const w = i === 2 || i === 3 ? 0.022 : 0.13 + tier * 0.012;
      const d = i === 2 || i === 3 ? 0.14 + tier * 0.012 : 0.022;
      pivot.add(ctx.makeMesh(new THREE.BoxGeometry(w, 0.068, d), obsidianArmor, {
        pos: [0, -0.045 - tier * 0.072, 0],
      }));
      pivot.add(ctx.makeMesh(new THREE.BoxGeometry(w * 1.04, 0.012, d * 1.04), crimsonLace, {
        pos: [0, -0.018 - tier * 0.072, 0],
      }));
      if (tier === 2) {
        pivot.add(ctx.makeMesh(new THREE.BoxGeometry(w * 1.05, 0.01, d * 1.05), goldTrim, {
          pos: [0, -0.078 - tier * 0.072, 0],
        }));
      }
    }
    skel.hips.add(pivot);
    kusazuri.push(pivot);
  }

  // --- Torso & Layered Obsidian Samurai Do Chestplate ---
  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.175, 0.148, 0.24, 10), obsidianArmor, {
    pos: [0, 0.09, 0],
  }));
  // Horizontal kozane lamellae bands on lower torso
  for (let i = 0; i < 3; i++) {
    skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.18 + i * 0.004, 0.176 + i * 0.004, 0.022, 12), crimsonLace, {
      pos: [0, 0.02 + i * 0.068, 0],
    }));
  }

  // Upper chest cuirass
  const chestCore = ctx.makeMesh(new THREE.BoxGeometry(0.36, 0.26, 0.24), obsidianArmor, {
    pos: [0, 0.08, 0.01],
  });
  skel.chest.add(chestCore);
  // Sculpted breastplate front & gold V-trim
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.32, 0.22, 0.05), obsidianArmor, {
    pos: [0, 0.09, 0.135],
  }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.34, 0.018, 0.26), goldTrim, {
    pos: [0, 0.205, 0.01],
  }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.33, 0.016, 0.255), goldTrim, {
    pos: [0, -0.04, 0.01],
  }));
  // Crimson odoshi chest lacing strips
  for (let x = -0.1; x <= 0.101; x += 0.066) {
    skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.018, 0.2, 0.02), crimsonLace, {
      pos: [x, 0.09, 0.158],
    }));
  }
  // Collar guard (nodowa)
  skel.chest.add(ctx.makeMesh(new THREE.TorusGeometry(0.11, 0.024, 8, 16), crimsonLace, {
    pos: [0, 0.22, 0.01],
    rot: [Math.PI * 0.5, 0, 0],
  }));

  // --- Neck & Head: Carved Porcelain-White Ash Mask + Kabuto/Topknot ---
  skel.neck.add(ctx.makeMesh(new THREE.CylinderGeometry(0.058, 0.068, 0.11, 10), innerCloth, {
    pos: [0, 0.04, 0],
  }));
  // Cranium / dark hood under kabuto
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.112, 14, 12), darkSteel, {
    pos: [0, 0.09, -0.01],
    scale: [0.94, 1.06, 1.0],
  }));
  // Porcelain-white Ash Mask
  const maskGroup = new THREE.Group();
  maskGroup.position.set(0, 0.085, 0.068);
  maskGroup.add(ctx.makeMesh(new THREE.SphereGeometry(0.094, 14, 12, -Math.PI * 0.45, Math.PI * 0.9, 0.2, Math.PI * 0.78), ashMaskMat, {
    scale: [0.96, 1.15, 0.68],
  }));
  // Cheek & chin contour
  maskGroup.add(ctx.makeMesh(new THREE.ConeGeometry(0.068, 0.09, 6), ashMaskMat, {
    pos: [0, -0.072, 0.015],
    rot: [Math.PI, 0, 0],
    scale: [1.0, 0.9, 0.65],
  }));
  // Subtle dark soot cracks across mask
  maskGroup.add(ctx.makeMesh(new THREE.BoxGeometry(0.006, 0.065, 0.008), sootCrackMat, {
    pos: [0.032, 0.038, 0.054],
    rot: [0, 0, -0.34],
  }));
  maskGroup.add(ctx.makeMesh(new THREE.BoxGeometry(0.005, 0.045, 0.008), sootCrackMat, {
    pos: [-0.042, -0.028, 0.051],
    rot: [0, 0, 0.48],
  }));
  // Dark recessed eye slits + glowing ember pupils
  for (const sx of [-1, 1]) {
    maskGroup.add(ctx.makeMesh(new THREE.BoxGeometry(0.036, 0.012, 0.012), sootCrackMat, {
      pos: [sx * 0.034, 0.016, 0.056],
      rot: [0, sx * 0.25, -sx * 0.14],
    }));
    maskGroup.add(ctx.makeMesh(new THREE.BoxGeometry(0.024, 0.0065, 0.014), emberEyeMat, {
      pos: [sx * 0.034, 0.016, 0.059],
      rot: [0, sx * 0.25, -sx * 0.14],
      castShadow: false,
    }));
  }
  skel.head.add(maskGroup);

  // Dark steel kabuto brow-crest + shikoro neck-guard + hair topknot silhouette
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.124, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), obsidianArmor, {
    pos: [0, 0.105, -0.012],
    scale: [1.0, 0.96, 1.06],
  }));
  // Subtle curved gold maedate crescent crest
  for (const sx of [-1, 1]) {
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.014, 0.11, 0.008), goldTrim, {
      pos: [sx * 0.038, 0.22, 0.088],
      rot: [0.18, 0, -sx * 0.42],
    }));
  }
  // Samurai topknot / hair bun at back-crown
  skel.head.add(ctx.makeMesh(new THREE.CylinderGeometry(0.026, 0.034, 0.09, 8), charcoalCloth, {
    pos: [0, 0.205, -0.095],
    rot: [-0.65, 0, 0],
  }));
  skel.head.add(ctx.makeMesh(new THREE.TorusGeometry(0.028, 0.006, 6, 10), crimsonLace, {
    pos: [0, 0.18, -0.078],
    rot: [Math.PI * 0.5 - 0.65, 0, 0],
  }));
  // Neck guard (shikoro)
  skel.head.add(ctx.makeMesh(new THREE.CylinderGeometry(0.11, 0.145, 0.085, 12, 1, true, Math.PI * 0.65, Math.PI * 1.7), obsidianArmor, {
    pos: [0, 0.055, -0.025],
  }));

  // --- Arms, Articulated Sode Shoulders & Kote Vambraces ---
  skel.leftShoulder.add(createSode(ctx, obsidianArmor, goldTrim, crimsonLace, -1, 1.0));
  skel.rightShoulder.add(createSode(ctx, obsidianArmor, goldTrim, crimsonLace, 1, 1.0));

  for (const side of [-1, 1]) {
    const upper = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const fore = side < 0 ? skel.leftForearm : skel.rightForearm;
    const hand = side < 0 ? skel.leftHand : skel.rightHand;

    upper.add(ctx.makeMesh(new THREE.CylinderGeometry(0.056, 0.048, 0.26, 10), innerCloth, {
      pos: [0, -0.14, 0],
    }));
    fore.add(ctx.makeMesh(new THREE.CylinderGeometry(0.047, 0.038, 0.24, 10), obsidianArmor, {
      pos: [0, -0.12, 0],
    }));
    fore.add(ctx.makeMesh(new THREE.BoxGeometry(0.02, 0.18, 0.06), goldTrim, {
      pos: [side * 0.038, -0.12, 0],
    }));
    hand.add(ctx.makeMesh(new THREE.BoxGeometry(0.052, 0.072, 0.06), darkSteel, {
      pos: [0, -0.035, 0.01],
    }));
  }

  // --- Legs: Pleated Hakama, Suneate Shin Guards & Waraji Sandals ---
  for (const side of [-1, 1]) {
    const thigh = side < 0 ? skel.leftThigh : skel.rightThigh;
    const shin = side < 0 ? skel.leftShin : skel.rightShin;
    const foot = side < 0 ? skel.leftFoot : skel.rightFoot;

    // Flared pleated hakama upper leg
    thigh.add(ctx.makeMesh(new THREE.CylinderGeometry(0.115, 0.132, 0.44, 10), charcoalCloth, {
      pos: [0, -0.22, 0],
    }));
    // Pleat ridges
    thigh.add(ctx.makeMesh(new THREE.BoxGeometry(0.026, 0.42, 0.17), charcoalCloth, {
      pos: [0, -0.22, 0.04],
    }));
    // Knee guard (tateage) + suneate shin armor
    shin.add(ctx.makeMesh(new THREE.BoxGeometry(0.095, 0.095, 0.055), obsidianArmor, {
      pos: [0, -0.01, 0.075],
    }));
    shin.add(ctx.makeMesh(new THREE.BoxGeometry(0.07, 0.014, 0.06), goldTrim, {
      pos: [0, 0.035, 0.076],
    }));
    shin.add(ctx.makeMesh(new THREE.CylinderGeometry(0.068, 0.052, 0.4, 10), obsidianArmor, {
      pos: [0, -0.21, 0],
    }));
    shin.add(ctx.makeMesh(new THREE.TorusGeometry(0.062, 0.008, 6, 12), crimsonLace, {
      pos: [0, -0.12, 0],
      rot: [Math.PI * 0.5, 0, 0],
    }));
    shin.add(ctx.makeMesh(new THREE.TorusGeometry(0.056, 0.008, 6, 12), crimsonLace, {
      pos: [0, -0.3, 0],
      rot: [Math.PI * 0.5, 0, 0],
    }));
    // Tabi sock + waraji sandal
    foot.add(ctx.makeMesh(new THREE.BoxGeometry(0.088, 0.052, 0.19), innerCloth, {
      pos: [0, -0.024, 0.045],
    }));
    foot.add(ctx.makeMesh(new THREE.BoxGeometry(0.094, 0.018, 0.21), sandalMat, {
      pos: [0, -0.052, 0.045],
    }));
  }

  // --- Hoshikiri Katana + KatanaMount + Scabbard ---
  const katanaMount = new THREE.Group();
  katanaMount.name = 'katanaMount';
  katanaMount.position.set(0, -0.04, 0.035);
  katanaMount.rotation.set(Math.PI * 0.48, 0, 0);
  skel.rightHand.add(katanaMount);

  const katana = createKatana(ctx, {
    bladeLength: 1.04,
    curvature: 0.048,
    bladeColor: 0x13161f,
    edgeColor: 0xe6c368,
    edgeEmissive: 0x6b4810,
    edgeEmissiveIntensity: 0.55,
    tsubaColor: 0xd9aa45,
    hiltColor: 0x8f151f,
  });
  katanaMount.add(katana.group);

  const scabbard = createScabbard(ctx, {
    length: 1.06,
    lacquerColor: 0x12131a,
    trimColor: 0xd4a64a,
    cordColor: 0x991924,
  });
  scabbard.position.set(-0.21, 0.02, -0.04);
  scabbard.rotation.set(0.95, 0.18, 0.25);
  skel.hips.add(scabbard);

  // --- Physics-Driven Flowing Crimson Scarf (6 articulated segments) ---
  const scarfSegments = [];
  let scarfParent = skel.chest;
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Group();
    seg.name = `scarfSegment_${i}`;
    if (i === 0) {
      seg.position.set(0, 0.2, -0.12);
    } else {
      seg.position.set(0, -0.145, -0.025);
    }
    const width = lerp(0.145, 0.065, i / 5);
    const mesh = ctx.makeMesh(new THREE.BoxGeometry(width, 0.16, 0.016), scarfMat, {
      pos: [0, -0.075, 0],
    });
    seg.add(mesh);
    if (i === 5) {
      seg.add(ctx.makeMesh(new THREE.BoxGeometry(width * 0.9, 0.02, 0.018), goldTrim, {
        pos: [0, -0.15, 0],
      }));
    }
    scarfParent.add(seg);
    scarfSegments.push(seg);
    scarfParent = seg;
  }

  // --- Dynamic Weapon Slash Trail ---
  const slashTrail = createSlashTrail(ctx, skel.root, 18);

  // --- Animation State Machine ---
  let currentState = 'idle';
  let stateTime = 0;
  let walkPhase = 0;
  let phaseLevel = 1;
  const scarfVel = new Float32Array(6);

  function getWeaponTipWorldPos(targetVec) {
    const v = targetVec || new THREE.Vector3();
    skel.root.updateMatrixWorld(true);
    return katana.bladeTip.getWorldPosition(v);
  }

  function getWeaponBaseWorldPos(targetVec) {
    const v = targetVec || new THREE.Vector3();
    skel.root.updateMatrixWorld(true);
    return katana.bladeBase.getWorldPosition(v);
  }

  function setPhase(phase) {
    phaseLevel = clamp(Number(phase) || 1, 1, 3);
    const boost = phaseLevel > 1 ? 1.45 : 0.55;
    ctx.updateBaseEmissive(katana.edgeMat, phaseLevel > 1 ? 0xffaa33 : 0x6b4810, boost);
  }

  function updateAnimation(state = 'idle', rawDt = 0.016, time = 0, extra = 0) {
    const dt = clamp(rawDt || 0.016, 0.001, 0.05);
    const moveSpeed = typeof extra === 'number' ? extra : (extra?.moveSpeed ?? 0);

    if (state !== currentState) {
      currentState = state;
      stateTime = 0;
    } else {
      stateTime += dt;
    }

    const pose = {};
    let blendSpeed = 13;
    let trailActive = false;
    let katanaRot = [Math.PI * 0.48, 0, 0];
    let scarfLift = 0.15;

    const breath = Math.sin(time * 2.1);

    switch (state) {
      case 'idle': {
        pose.hipOffsetY = breath * 0.012;
        pose.hips = [0, 0.14, 0];
        pose.torso = [0.03 + breath * 0.015, -0.1, 0];
        pose.chest = [breath * 0.02, -0.04, 0];
        pose.head = [Math.sin(time * 0.9) * 0.03, Math.sin(time * 0.65) * 0.08, 0];
        pose.leftUpperArm = [0.12, 0.1, 0.18];
        pose.leftForearm = [-0.45, 0.12, 0];
        pose.rightUpperArm = [0.18, -0.15, -0.2];
        pose.rightForearm = [-0.52, -0.08, 0];
        pose.rightHand = [0.12, 0, -0.08];
        pose.leftThigh = [-0.08, -0.1, 0.05];
        pose.leftShin = [0.14, 0, 0];
        pose.rightThigh = [0.06, 0.14, -0.05];
        pose.rightShin = [0.1, 0, 0];
        break;
      }

      case 'walk':
      case 'run':
      case 'sprint': {
        const isSprint = state === 'sprint';
        const isRun = state === 'run';
        const speedRef = moveSpeed > 0.05 ? moveSpeed : isSprint ? 7.5 : isRun ? 4.8 : 2.2;
        const strideRate = clamp(speedRef * 1.85, 2.2, 13.5);
        walkPhase += dt * strideRate;
        const amp = isSprint ? 1.25 : isRun ? 0.95 : clamp(speedRef / 3.0, 0.45, 0.8);
        const lean = isSprint ? 0.34 : isRun ? 0.2 : 0.08;
        addGaitToPose(pose, walkPhase, amp, lean);
        pose.head = [-lean * 0.55, 0, 0];
        // Hold Hoshikiri swept back when sprinting
        if (isSprint) {
          pose.rightUpperArm = [0.65, -0.25, -0.32];
          pose.rightForearm = [-0.25, 0, 0];
          katanaRot = [Math.PI * 0.62, 0, -0.15];
          scarfLift = 1.05;
        } else if (isRun) {
          pose.rightUpperArm = [0.42, -0.18, -0.24];
          pose.rightForearm = [-0.42, 0, 0];
          scarfLift = 0.72;
        } else {
          scarfLift = 0.35;
        }
        break;
      }

      case 'jump': {
        pose.hipOffsetY = 0.06;
        pose.torso = [0.18, 0, 0];
        pose.leftThigh = [-0.75, 0, 0.08];
        pose.leftShin = [1.05, 0, 0];
        pose.rightThigh = [-0.32, 0, -0.08];
        pose.rightShin = [0.55, 0, 0];
        pose.leftUpperArm = [-0.6, 0, 0.48];
        pose.leftForearm = [-0.65, 0, 0];
        pose.rightUpperArm = [0.35, -0.2, -0.45];
        pose.rightForearm = [-0.5, 0, 0];
        scarfLift = 0.85;
        blendSpeed = 16;
        break;
      }

      case 'fall': {
        pose.torso = [0.1, 0, 0];
        pose.leftThigh = [-0.45, 0, 0.12];
        pose.leftShin = [0.65, 0, 0];
        pose.rightThigh = [-0.2, 0, -0.12];
        pose.rightShin = [0.35, 0, 0];
        pose.leftUpperArm = [-0.85, 0, 0.62];
        pose.leftForearm = [-0.4, 0, 0];
        pose.rightUpperArm = [-0.35, -0.15, -0.55];
        pose.rightForearm = [-0.55, 0, 0];
        scarfLift = 1.25;
        break;
      }

      case 'land': {
        pose.hipOffsetY = -0.22;
        pose.torso = [0.36, 0, 0];
        pose.leftThigh = [-0.78, 0, 0.12];
        pose.leftShin = [1.22, 0, 0];
        pose.rightThigh = [-0.68, 0, -0.12];
        pose.rightShin = [1.1, 0, 0];
        pose.leftUpperArm = [0.35, 0, 0.4];
        pose.rightUpperArm = [0.45, -0.2, -0.35];
        blendSpeed = 20;
        break;
      }

      case 'dodge':
      case 'dash': {
        const isDash = state === 'dash';
        pose.hipOffsetY = isDash ? -0.16 : -0.24;
        pose.torso = [isDash ? 0.58 : 0.45, isDash ? -0.2 : 0.35, 0];
        pose.leftThigh = [-0.85, 0, 0.12];
        pose.leftShin = [1.15, 0, 0];
        pose.rightThigh = [0.55, 0, -0.1];
        pose.rightShin = [0.45, 0, 0];
        pose.leftUpperArm = [0.6, 0.2, 0.35];
        pose.rightUpperArm = [0.85, -0.35, -0.35];
        pose.rightForearm = [-0.25, 0, 0];
        katanaRot = [Math.PI * 0.68, 0, 0];
        scarfLift = 1.35;
        blendSpeed = 22;
        break;
      }

      case 'atk1': {
        // Diagonal downward-left slash
        const p = clamp(stateTime / 0.38, 0, 1);
        const swing = smoothstep(0.18, 0.72, p);
        pose.hipOffsetY = -0.08;
        pose.hips = [0, lerp(-0.35, 0.52, swing), 0];
        pose.torso = [0.16, lerp(-0.42, 0.58, swing), 0];
        pose.rightUpperArm = [lerp(-2.05, 0.55, swing), lerp(-0.4, 0.75, swing), lerp(-0.55, 0.42, swing)];
        pose.rightForearm = [lerp(-0.45, -0.2, swing), 0, 0];
        pose.leftUpperArm = [lerp(-0.5, 0.35, swing), 0.3, 0.25];
        pose.leftForearm = [-0.75, 0, 0];
        pose.leftThigh = [-0.36, 0, 0.08];
        pose.leftShin = [0.42, 0, 0];
        pose.rightThigh = [0.28, 0, -0.08];
        pose.rightShin = [0.22, 0, 0];
        katanaRot = [Math.PI * 0.45, 0, lerp(-0.35, 0.45, swing)];
        trailActive = p > 0.16 && p < 0.78;
        slashTrail.setPalette(0xffe8a8, 0xff8c2b);
        blendSpeed = 26;
        scarfLift = 0.75;
        break;
      }

      case 'atk2': {
        // Reverse horizontal sweep (left -> right)
        const p = clamp(stateTime / 0.38, 0, 1);
        const swing = smoothstep(0.15, 0.72, p);
        pose.hipOffsetY = -0.1;
        pose.hips = [0, lerp(0.55, -0.62, swing), 0];
        pose.torso = [0.14, lerp(0.52, -0.58, swing), 0];
        pose.rightUpperArm = [-0.72, lerp(0.95, -1.15, swing), lerp(0.35, -0.85, swing)];
        pose.rightForearm = [-0.25, 0, 0];
        pose.leftUpperArm = [0.25, -0.25, 0.42];
        pose.leftForearm = [-0.65, 0, 0];
        pose.leftThigh = [0.24, 0, 0.08];
        pose.leftShin = [0.24, 0, 0];
        pose.rightThigh = [-0.38, 0, -0.08];
        pose.rightShin = [0.46, 0, 0];
        katanaRot = [Math.PI * 0.5, 0, Math.PI * 0.5];
        trailActive = p > 0.14 && p < 0.78;
        slashTrail.setPalette(0xfff0be, 0xff9933);
        blendSpeed = 26;
        scarfLift = 0.85;
        break;
      }

      case 'atk3': {
        // Spinning overhead cleaving finisher
        const p = clamp(stateTime / 0.52, 0, 1);
        const spin = smoothstep(0.0, 0.45, p) * Math.PI * 2;
        const slam = smoothstep(0.42, 0.82, p);
        pose.hipOffsetY = lerp(0.08, -0.16, slam);
        pose.hips = [0, spin, 0];
        pose.torso = [lerp(-0.18, 0.42, slam), 0, 0];
        pose.rightUpperArm = [lerp(-2.55, 0.72, slam), 0.15, -0.12];
        pose.rightForearm = [lerp(-0.55, -0.12, slam), 0, 0];
        pose.leftUpperArm = [lerp(-2.25, 0.48, slam), -0.25, 0.18];
        pose.leftForearm = [-0.45, 0, 0];
        pose.leftThigh = [-0.46, 0, 0.1];
        pose.leftShin = [0.58, 0, 0];
        pose.rightThigh = [0.35, 0, -0.1];
        pose.rightShin = [0.32, 0, 0];
        trailActive = p > 0.25 && p < 0.86;
        slashTrail.setPalette(0xfff3cc, 0xff6b1a);
        blendSpeed = 28;
        scarfLift = 1.1;
        break;
      }

      case 'heavy': {
        // Wide wind-up into devastating diagonal cleave
        const p = clamp(stateTime / 0.65, 0, 1);
        const swing = smoothstep(0.35, 0.78, p);
        pose.hipOffsetY = lerp(-0.05, -0.18, swing);
        pose.hips = [0, lerp(-0.65, 0.65, swing), 0];
        pose.torso = [lerp(-0.22, 0.45, swing), lerp(-0.5, 0.55, swing), 0];
        pose.rightUpperArm = [lerp(-2.35, 0.8, swing), lerp(-0.45, 0.55, swing), lerp(-0.6, 0.25, swing)];
        pose.rightForearm = [lerp(-0.65, -0.1, swing), 0, 0];
        pose.leftUpperArm = [lerp(-1.9, 0.55, swing), -0.35, 0.25];
        pose.leftForearm = [-0.55, 0, 0];
        pose.leftThigh = [-0.52, 0, 0.1];
        pose.leftShin = [0.64, 0, 0];
        pose.rightThigh = [0.42, 0, -0.1];
        pose.rightShin = [0.35, 0, 0];
        trailActive = p > 0.34 && p < 0.84;
        slashTrail.setPalette(0xff5522, 0xaa0c08);
        blendSpeed = 24;
        scarfLift = 0.95;
        break;
      }

      case 'charged': {
        // Iaijutsu crouch-and-draw flash slash
        const p = clamp(stateTime / 0.72, 0, 1);
        const draw = smoothstep(0.48, 0.74, p);
        pose.hipOffsetY = lerp(-0.28, -0.12, draw);
        pose.hips = [0, lerp(0.55, -0.82, draw), 0];
        pose.torso = [lerp(0.42, 0.22, draw), lerp(0.45, -0.68, draw), 0];
        pose.rightUpperArm = [lerp(0.32, -0.85, draw), lerp(0.95, -1.25, draw), lerp(0.4, -0.85, draw)];
        pose.rightForearm = [lerp(-1.15, -0.12, draw), 0, 0];
        pose.leftUpperArm = [0.22, 0.35, 0.25];
        pose.leftForearm = [-0.95, 0, 0];
        pose.leftThigh = [-0.72, 0, 0.12];
        pose.leftShin = [1.05, 0, 0];
        pose.rightThigh = [0.45, 0, -0.12];
        pose.rightShin = [0.55, 0, 0];
        katanaRot = [Math.PI * 0.52, 0, lerp(-0.2, Math.PI * 0.45, draw)];
        trailActive = p > 0.46 && p < 0.86;
        slashTrail.setPalette(0xfff9d6, 0xffc822);
        blendSpeed = 28;
        scarfLift = lerp(0.25, 1.35, draw);
        break;
      }

      case 'deflect': {
        // Diagonal katana guard pose
        pose.hipOffsetY = -0.12;
        pose.hips = [0, -0.24, 0];
        pose.torso = [0.1, 0.2, 0];
        pose.rightUpperArm = [-1.12, 0.52, -0.25];
        pose.rightForearm = [-0.95, 0.35, 0];
        pose.leftUpperArm = [-0.95, -0.35, 0.28];
        pose.leftForearm = [-1.05, -0.25, 0];
        pose.leftThigh = [-0.38, -0.1, 0.1];
        pose.leftShin = [0.52, 0, 0];
        pose.rightThigh = [0.25, 0.12, -0.1];
        pose.rightShin = [0.35, 0, 0];
        katanaRot = [0.35, 0.25, 0.92];
        blendSpeed = 24;
        break;
      }

      case 'parry_riposte': {
        const p = clamp(stateTime / 0.52, 0, 1);
        const thrust = smoothstep(0.2, 0.65, p);
        pose.hipOffsetY = -0.14;
        pose.hips = [0, lerp(-0.4, 0.45, thrust), 0];
        pose.torso = [lerp(0.05, 0.34, thrust), lerp(-0.35, 0.48, thrust), 0];
        pose.rightUpperArm = [lerp(-0.9, -1.48, thrust), lerp(0.4, 0.15, thrust), -0.12];
        pose.rightForearm = [lerp(-1.1, -0.06, thrust), 0, 0];
        pose.leftUpperArm = [0.3, 0.25, 0.45];
        pose.leftForearm = [-0.6, 0, 0];
        pose.leftThigh = [-0.55, 0, 0.1];
        pose.leftShin = [0.68, 0, 0];
        pose.rightThigh = [0.48, 0, -0.1];
        pose.rightShin = [0.35, 0, 0];
        katanaRot = [Math.PI * 0.48, 0, 0];
        trailActive = p > 0.18 && p < 0.78;
        slashTrail.setPalette(0x77ffee, 0x2299ff);
        blendSpeed = 28;
        scarfLift = 1.0;
        break;
      }

      case 'spirit': {
        // Ethereal spirit-blade sweeping surge
        const p = clamp(stateTime / 0.68, 0, 1);
        const unleash = smoothstep(0.28, 0.78, p);
        pose.hipOffsetY = lerp(0.14, -0.08, unleash);
        pose.hips = [0, lerp(-0.55, 0.85, unleash), 0];
        pose.torso = [lerp(-0.22, 0.25, unleash), lerp(-0.4, 0.65, unleash), 0];
        pose.rightUpperArm = [lerp(-2.2, -0.55, unleash), lerp(-0.4, 1.0, unleash), lerp(-0.5, 0.55, unleash)];
        pose.rightForearm = [-0.18, 0, 0];
        pose.leftUpperArm = [-1.15, 0.2, 0.55];
        pose.leftForearm = [-0.55, 0, 0];
        pose.leftThigh = [-0.32, 0, 0.08];
        pose.leftShin = [0.48, 0, 0];
        pose.rightThigh = [0.22, 0, -0.08];
        pose.rightShin = [0.38, 0, 0];
        trailActive = p > 0.22 && p < 0.88;
        slashTrail.setPalette(0x66fff0, 0x1a75ff);
        blendSpeed = 22;
        scarfLift = 1.3;
        break;
      }

      case 'heal': {
        pose.hipOffsetY = -0.14;
        pose.torso = [0.16, 0, 0];
        pose.head = [0.18, 0, 0];
        pose.leftUpperArm = [-0.95, -0.45, 0.25];
        pose.leftForearm = [-1.25, 0, 0];
        pose.rightUpperArm = [0.2, -0.15, -0.22];
        pose.rightForearm = [-0.45, 0, 0];
        pose.leftThigh = [-0.35, 0, 0.08];
        pose.leftShin = [0.5, 0, 0];
        pose.rightThigh = [0.22, 0, -0.08];
        pose.rightShin = [0.35, 0, 0];
        break;
      }

      case 'stagger':
      case 'hurt': {
        const wobble = Math.sin(time * 16) * (state === 'stagger' ? 0.14 : 0.06);
        pose.hipOffsetY = -0.1;
        pose.torso = [-0.32, wobble, wobble * 0.5];
        pose.head = [-0.28, -wobble, 0];
        pose.leftUpperArm = [-0.45, 0, 0.55];
        pose.leftForearm = [-0.55, 0, 0];
        pose.rightUpperArm = [-0.35, -0.2, -0.62];
        pose.rightForearm = [-0.45, 0, 0];
        pose.leftThigh = [-0.24, 0, 0.1];
        pose.leftShin = [0.38, 0, 0];
        pose.rightThigh = [0.22, 0, -0.1];
        pose.rightShin = [0.32, 0, 0];
        blendSpeed = 22;
        break;
      }

      case 'death': {
        const p = smoothstep(0.0, 0.85, stateTime);
        pose.hipOffsetY = lerp(0, -0.78, p);
        pose.hips = [lerp(0, -1.42, p), 0.15 * p, 0.18 * p];
        pose.torso = [lerp(-0.2, -0.15, p), 0, 0];
        pose.head = [-0.25 * p, 0.2 * p, 0];
        pose.leftUpperArm = [-0.2 * p, 0, 0.85 * p];
        pose.leftForearm = [-0.35 * p, 0, 0];
        pose.rightUpperArm = [0.15 * p, 0, -0.95 * p];
        pose.rightForearm = [-0.25 * p, 0, 0];
        pose.leftThigh = [0.2 * p, 0, 0.15 * p];
        pose.leftShin = [0.35 * p, 0, 0];
        pose.rightThigh = [0.15 * p, 0, -0.18 * p];
        pose.rightShin = [0.25 * p, 0, 0];
        blendSpeed = 10;
        break;
      }

      case 'victory': {
        pose.hipOffsetY = breath * 0.01;
        pose.torso = [-0.06, -0.18, 0];
        pose.head = [-0.08, 0.12, 0];
        pose.rightUpperArm = [-1.45, -0.25, -0.35];
        pose.rightForearm = [-0.35, 0, 0];
        pose.leftUpperArm = [0.22, 0.2, 0.24];
        pose.leftForearm = [-0.65, 0, 0];
        pose.leftThigh = [-0.1, 0, 0.08];
        pose.leftShin = [0.14, 0, 0];
        pose.rightThigh = [0.1, 0, -0.08];
        pose.rightShin = [0.12, 0, 0];
        katanaRot = [Math.PI * 0.28, 0, -0.15];
        scarfLift = 0.45;
        break;
      }

      case 'interact': {
        pose.hipOffsetY = -0.06;
        pose.torso = [0.24, 0, 0];
        pose.head = [0.18, 0, 0];
        pose.leftUpperArm = [-0.72, -0.15, 0.18];
        pose.leftForearm = [-0.45, 0, 0];
        pose.rightUpperArm = [0.16, -0.1, -0.18];
        pose.rightForearm = [-0.42, 0, 0];
        break;
      }

      default:
        break;
    }

    blendSkeletonPose(skel, pose, blendSpeed, dt);
    katanaMount.rotation.x = dampAngle(katanaMount.rotation.x, katanaRot[0], blendSpeed, dt);
    katanaMount.rotation.y = dampAngle(katanaMount.rotation.y, katanaRot[1], blendSpeed, dt);
    katanaMount.rotation.z = dampAngle(katanaMount.rotation.z, katanaRot[2], blendSpeed, dt);

    // Subtle kusazuri thigh-tasset follow-through
    kusazuri[0].rotation.x = damp(kusazuri[0].rotation.x, 0.12 + Math.max(0, -skel.leftThigh.rotation.x) * 0.75, 12, dt);
    kusazuri[1].rotation.x = damp(kusazuri[1].rotation.x, 0.12 + Math.max(0, -skel.rightThigh.rotation.x) * 0.75, 12, dt);

    // Physics-driven flowing 6-segment crimson scarf
    const windSpeed = 2.6 + moveSpeed * 0.9 + scarfLift * 3.0;
    for (let i = 0; i < scarfSegments.length; i++) {
      const seg = scarfSegments[i];
      const wave = Math.sin(time * windSpeed - i * 0.78);
      const sway = Math.cos(time * (windSpeed * 0.65) - i * 0.62);
      const targetX = (i === 0 ? 0.35 + scarfLift * 0.7 : 0.08 + scarfLift * 0.12) + wave * (0.14 + i * 0.035);
      const targetZ = sway * (0.07 + i * 0.032) - skel.torso.rotation.y * 0.18;
      // Spring-damper feel
      const spring = (targetX - seg.rotation.x) * 42;
      scarfVel[i] = (scarfVel[i] + spring * dt) * Math.exp(-7.5 * dt);
      seg.rotation.x = clamp(seg.rotation.x + scarfVel[i] * dt, -0.3, 1.55);
      seg.rotation.z = damp(seg.rotation.z, targetZ, 9, dt);
    }

    // Update 3D weapon slash trail ribbon
    if (trailActive || slashTrail.mesh.visible) {
      skel.root.updateMatrixWorld(true);
      katana.bladeTip.getWorldPosition(_v1);
      katana.bladeBase.getWorldPosition(_v2);
      slashTrail.update(trailActive, _v1, _v2, dt);
    }
  }

  return {
    group: skel.root,
    skeleton: skel,
    scarfSegments,
    katanaMount,
    scabbard,
    slashTrail,
    updateAnimation,
    setHitFlash: ctx.setHitFlash,
    setPhase,
    getWeaponTipWorldPos,
    getWeaponBaseWorldPos,
    dispose: ctx.dispose,
  };
}

// ============================================================================
// 2. SIX UNIQUELY MODELLED 3D BOSSES (createBossRig(bossId))
// ============================================================================

function createBossBaseAnimator(skel, ctx, cfg) {
  let currentState = 'idle';
  let stateTime = 0;
  let walkPhase = 0;
  let phaseLevel = 1;

  function setPhase(phase) {
    phaseLevel = clamp(Number(phase) || 1, 1, 3);
    if (cfg.onPhaseChange) cfg.onPhaseChange(phaseLevel);
  }

  function updateAnimation(state = 'idle', rawDt = 0.016, time = 0, extra = 0) {
    const dt = clamp(rawDt || 0.016, 0.001, 0.05);
    const moveSpeed = typeof extra === 'number' ? extra : (extra?.moveSpeed ?? 0);

    if (state !== currentState) {
      currentState = state;
      stateTime = 0;
    } else {
      stateTime += dt;
    }

    const pose = {};
    let blendSpeed = cfg.blendSpeed || 10;
    let trailActive = false;
    const breath = Math.sin(time * 1.9);

    switch (state) {
      case 'idle': {
        pose.hipOffsetY = breath * 0.03 * (cfg.scale || 1);
        pose.torso = [0.04 + breath * 0.025, 0, 0];
        pose.head = [breath * 0.03, Math.sin(time * 0.7) * 0.1, 0];
        pose.leftUpperArm = [0.15, 0, 0.24];
        pose.leftForearm = [-0.45, 0, 0];
        pose.rightUpperArm = [0.22, -0.15, -0.26];
        pose.rightForearm = [-0.55, 0, 0];
        pose.leftThigh = [-0.08, 0, 0.08];
        pose.leftShin = [0.16, 0, 0];
        pose.rightThigh = [0.08, 0, -0.08];
        pose.rightShin = [0.14, 0, 0];
        break;
      }

      case 'walk':
      case 'run': {
        const rate = clamp((moveSpeed > 0.05 ? moveSpeed : 3.0) * (cfg.strideScale || 1.3), 1.8, 8.5);
        walkPhase += dt * rate;
        addGaitToPose(pose, walkPhase, cfg.gaitAmp || 0.85, 0.12);
        break;
      }

      case 'telegraph': {
        const pulse = Math.sin(time * 22) * 0.06;
        pose.hipOffsetY = -0.14 * (cfg.scale || 1);
        pose.hips = [0, -0.45, 0];
        pose.torso = [-0.24, -0.42 + pulse, 0];
        pose.head = [0.18, 0.3, 0];
        pose.rightUpperArm = [-2.25, -0.35, -0.48];
        pose.rightForearm = [-0.55, 0, 0];
        pose.leftUpperArm = [-1.2, 0.25, 0.55];
        pose.leftForearm = [-0.6, 0, 0];
        pose.leftThigh = [-0.42, 0, 0.12];
        pose.leftShin = [0.58, 0, 0];
        pose.rightThigh = [0.32, 0, -0.12];
        pose.rightShin = [0.42, 0, 0];
        blendSpeed = 14;
        break;
      }

      case 'attack1': {
        const p = clamp(stateTime / 0.65, 0, 1);
        const s = smoothstep(0.22, 0.72, p);
        pose.hipOffsetY = lerp(0.05, -0.18, s) * (cfg.scale || 1);
        pose.hips = [0, lerp(-0.5, 0.58, s), 0];
        pose.torso = [lerp(-0.25, 0.48, s), lerp(-0.45, 0.55, s), 0];
        pose.rightUpperArm = [lerp(-2.35, 0.78, s), lerp(-0.3, 0.55, s), lerp(-0.5, 0.3, s)];
        pose.rightForearm = [lerp(-0.5, -0.12, s), 0, 0];
        pose.leftUpperArm = [lerp(-0.8, 0.45, s), 0.2, 0.45];
        pose.leftForearm = [-0.5, 0, 0];
        pose.leftThigh = [-0.45, 0, 0.1];
        pose.leftShin = [0.6, 0, 0];
        pose.rightThigh = [0.35, 0, -0.1];
        pose.rightShin = [0.35, 0, 0];
        trailActive = p > 0.22 && p < 0.78;
        blendSpeed = 20;
        break;
      }

      case 'attack2': {
        const p = clamp(stateTime / 0.68, 0, 1);
        const s = smoothstep(0.18, 0.76, p);
        pose.hipOffsetY = -0.12 * (cfg.scale || 1);
        pose.hips = [0, lerp(0.68, -0.78, s), 0];
        pose.torso = [0.22, lerp(0.62, -0.72, s), 0];
        pose.rightUpperArm = [-0.75, lerp(1.05, -1.25, s), lerp(0.45, -0.95, s)];
        pose.rightForearm = [-0.2, 0, 0];
        pose.leftUpperArm = [-0.75, lerp(-0.95, 1.05, s), lerp(-0.4, 0.85, s)];
        pose.leftForearm = [-0.25, 0, 0];
        pose.leftThigh = [0.32, 0, 0.1];
        pose.leftShin = [0.35, 0, 0];
        pose.rightThigh = [-0.48, 0, -0.1];
        pose.rightShin = [0.58, 0, 0];
        trailActive = p > 0.16 && p < 0.8;
        blendSpeed = 22;
        break;
      }

      case 'attack3': {
        const p = clamp(stateTime / 0.82, 0, 1);
        const spin = smoothstep(0.05, 0.55, p) * Math.PI * 2;
        const slam = smoothstep(0.48, 0.86, p);
        pose.hipOffsetY = lerp(0.12, -0.24, slam) * (cfg.scale || 1);
        pose.hips = [0, spin, 0];
        pose.torso = [lerp(-0.28, 0.55, slam), 0, 0];
        pose.rightUpperArm = [lerp(-2.5, 0.85, slam), 0.1, -0.25];
        pose.leftUpperArm = [lerp(-2.5, 0.85, slam), -0.1, 0.25];
        pose.rightForearm = [-0.25, 0, 0];
        pose.leftForearm = [-0.25, 0, 0];
        pose.leftThigh = [-0.55, 0, 0.14];
        pose.leftShin = [0.75, 0, 0];
        pose.rightThigh = [0.42, 0, -0.14];
        pose.rightShin = [0.48, 0, 0];
        trailActive = p > 0.25 && p < 0.88;
        blendSpeed = 20;
        break;
      }

      case 'leap': {
        const p = clamp(stateTime / 0.78, 0, 1);
        const arc = Math.sin(p * Math.PI);
        pose.hipOffsetY = (arc * 0.65 - 0.18 * (1 - arc)) * (cfg.scale || 1);
        pose.torso = [lerp(-0.25, 0.52, p), 0, 0];
        pose.rightUpperArm = [lerp(-2.4, 0.75, smoothstep(0.55, 0.92, p)), 0, -0.35];
        pose.leftUpperArm = [lerp(-2.1, 0.65, smoothstep(0.55, 0.92, p)), 0, 0.35];
        pose.leftThigh = [-0.75 * arc - 0.35, 0, 0.14];
        pose.leftShin = [1.05 * arc + 0.45, 0, 0];
        pose.rightThigh = [-0.55 * arc - 0.25, 0, -0.14];
        pose.rightShin = [0.85 * arc + 0.35, 0, 0];
        trailActive = p > 0.52 && p < 0.94;
        blendSpeed = 18;
        break;
      }

      case 'phase_shift': {
        const roar = Math.sin(clamp(stateTime / 1.1, 0, 1) * Math.PI);
        pose.hipOffsetY = -0.12 * roar * (cfg.scale || 1);
        pose.torso = [-0.38 * roar, 0, 0];
        pose.head = [-0.45 * roar, Math.sin(time * 24) * 0.08, 0];
        pose.leftUpperArm = [-0.85 * roar, -0.3, 0.95 * roar + 0.25];
        pose.rightUpperArm = [-0.85 * roar, 0.3, -0.95 * roar - 0.25];
        pose.leftForearm = [-0.65, 0, 0];
        pose.rightForearm = [-0.65, 0, 0];
        pose.leftThigh = [-0.35 * roar, 0, 0.15];
        pose.leftShin = [0.48 * roar, 0, 0];
        pose.rightThigh = [-0.35 * roar, 0, -0.15];
        pose.rightShin = [0.48 * roar, 0, 0];
        blendSpeed = 14;
        break;
      }

      case 'stagger':
      case 'hurt': {
        const wob = Math.sin(time * 15) * (state === 'stagger' ? 0.15 : 0.06);
        pose.hipOffsetY = -0.15 * (cfg.scale || 1);
        pose.torso = [-0.3, wob, wob * 0.5];
        pose.head = [-0.25, -wob, 0];
        pose.leftUpperArm = [-0.3, 0, 0.65];
        pose.rightUpperArm = [-0.25, 0, -0.65];
        blendSpeed = 18;
        break;
      }

      case 'death': {
        const p = smoothstep(0, 1.0, stateTime);
        pose.hipOffsetY = -skel.baseHipY * 0.82 * p;
        pose.hips = [-1.42 * p, 0.2 * p, 0.15 * p];
        pose.torso = [-0.15 * p, 0, 0];
        pose.leftUpperArm = [0, 0, 1.05 * p];
        pose.rightUpperArm = [0, 0, -1.05 * p];
        pose.leftThigh = [0.2 * p, 0, 0.2 * p];
        pose.rightThigh = [0.15 * p, 0, -0.2 * p];
        blendSpeed = 8;
        break;
      }

      default:
        break;
    }

    if (cfg.onUpdate) {
      cfg.onUpdate({ state, stateTime, dt, time, phaseLevel, pose, trailActive, moveSpeed });
    }

    blendSkeletonPose(skel, pose, blendSpeed, dt);

    if (cfg.slashTrail && cfg.weaponTip && cfg.weaponBase) {
      if (trailActive || cfg.slashTrail.mesh.visible) {
        skel.root.updateMatrixWorld(true);
        cfg.weaponTip.getWorldPosition(_v1);
        cfg.weaponBase.getWorldPosition(_v2);
        cfg.slashTrail.update(trailActive, _v1, _v2, dt);
      }
    }
  }

  return {
    group: skel.root,
    skeleton: skel,
    updateAnimation,
    setHitFlash: ctx.setHitFlash,
    setPhase,
    getWeaponTipWorldPos(v) {
      const out = v || new THREE.Vector3();
      skel.root.updateMatrixWorld(true);
      return (cfg.weaponTip || skel.rightHand).getWorldPosition(out);
    },
    getWeaponBaseWorldPos(v) {
      const out = v || new THREE.Vector3();
      skel.root.updateMatrixWorld(true);
      return (cfg.weaponBase || skel.rightHand).getWorldPosition(out);
    },
    dispose: ctx.dispose,
  };
}

// --- Boss 0: Oni-Kabuto Warden (3.1m tall) ---
function createOniKabutoWarden() {
  const ctx = createRigContext();
  const s = 1.68; // ~3.1m tall
  const skel = createHumanoidSkeleton(s, {
    hipY: 0.92,
    torsoY: 0.16,
    chestY: 0.28,
    neckY: 0.26,
    headY: 0.1,
    shoulderX: 0.31,
    shoulderY: 0.2,
    upperArmLen: 0.3,
    forearmLen: 0.28,
    hipX: 0.14,
  });

  const obsidian = ctx.physMat({ color: 0x16141a, metalness: 0.65, roughness: 0.32, clearcoat: 0.45 });
  const iron = ctx.stdMat({ color: 0x2e2c34, metalness: 0.82, roughness: 0.42 });
  const hornMat = ctx.stdMat({ color: 0xe6d7b8, roughness: 0.45, metalness: 0.12 });
  const emberMat = ctx.stdMat({
    color: 0xff5511,
    emissive: 0xff3b08,
    emissiveIntensity: 1.5,
    roughness: 0.25,
  }, false);
  const clothMat = ctx.stdMat({ color: 0x3b1214, roughness: 0.9 });

  // Massive barrel torso + molten ember cracks
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.32, 0.36, 0.32, 10), obsidian));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    skel.hips.add(ctx.makeMesh(new THREE.BoxGeometry(0.24, 0.48, 0.05), clothMat, {
      pos: [Math.sin(a) * 0.35, -0.26, Math.cos(a) * 0.35],
      rot: [0, a, 0],
    }));
  }

  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.38, 0.31, 0.44, 10), obsidian, { pos: [0, 0.16, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.84, 0.56, 0.54), obsidian, { pos: [0, 0.18, 0.02] }));
  // Glowing molten ember crack seams across chestplate
  const cracks = [
    [0, 0.22, 0.3, 0, 0, 0.35, 0.46, 0.032],
    [-0.14, 0.14, 0.3, 0, 0, -0.52, 0.34, 0.026],
    [0.16, 0.28, 0.3, 0, 0, 0.62, 0.28, 0.024],
    [0, 0.16, -0.26, 0, 0, -0.28, 0.42, 0.028],
  ];
  for (const [x, y, z, rx, ry, rz, w, h] of cracks) {
    skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(w, h, 0.025), emberMat, {
      pos: [x, y, z],
      rot: [rx, ry, rz],
      castShadow: false,
    }));
  }

  // Broad horned Oni-Mask Kabuto
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.22, 12, 10), obsidian, { pos: [0, 0.16, 0] }));
  skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.34, 0.28, 0.14), iron, { pos: [0, 0.14, 0.17] }));
  // Glowing ember eyes + fanged oni jaw
  for (const sx of [-1, 1]) {
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.08, 0.032, 0.03), emberMat, {
      pos: [sx * 0.085, 0.18, 0.24],
      rot: [0, 0, -sx * 0.2],
      castShadow: false,
    }));
    // Curved oni horns
    skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.055, 0.44, 8), hornMat, {
      pos: [sx * 0.18, 0.42, 0.08],
      rot: [0.35, 0, -sx * 0.42],
    }));
    // Fangs
    skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.024, 0.085, 5), hornMat, {
      pos: [sx * 0.075, 0.06, 0.24],
      rot: [0, 0, -sx * 0.12],
    }));
  }

  // Massive spiked obsidian pauldrons
  for (const side of [-1, 1]) {
    const sh = side < 0 ? skel.leftShoulder : skel.rightShoulder;
    sh.add(ctx.makeMesh(new THREE.SphereGeometry(0.27, 10, 8), obsidian, {
      pos: [side * 0.12, 0.06, 0],
      scale: [1.15, 0.9, 1.1],
    }));
    for (let k = 0; k < 3; k++) {
      sh.add(ctx.makeMesh(new THREE.ConeGeometry(0.048, 0.24, 6), iron, {
        pos: [side * (0.28 + k * 0.04), 0.22 - k * 0.1, (k - 1) * 0.14],
        rot: [(k - 1) * 0.25, 0, -side * (0.65 + k * 0.22)],
      }));
    }
    const upper = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const fore = side < 0 ? skel.leftForearm : skel.rightForearm;
    const hand = side < 0 ? skel.leftHand : skel.rightHand;
    upper.add(ctx.makeMesh(new THREE.CylinderGeometry(0.14, 0.12, 0.48, 8), iron, { pos: [0, -0.24, 0] }));
    fore.add(ctx.makeMesh(new THREE.CylinderGeometry(0.13, 0.11, 0.44, 8), obsidian, { pos: [0, -0.22, 0] }));
    hand.add(ctx.makeMesh(new THREE.BoxGeometry(0.15, 0.16, 0.16), iron, { pos: [0, -0.07, 0] }));

    const thigh = side < 0 ? skel.leftThigh : skel.rightThigh;
    const shin = side < 0 ? skel.leftShin : skel.rightShin;
    const foot = side < 0 ? skel.leftFoot : skel.rightFoot;
    thigh.add(ctx.makeMesh(new THREE.CylinderGeometry(0.17, 0.15, 0.7, 8), obsidian, { pos: [0, -0.35, 0] }));
    shin.add(ctx.makeMesh(new THREE.CylinderGeometry(0.15, 0.13, 0.68, 8), iron, { pos: [0, -0.34, 0] }));
    foot.add(ctx.makeMesh(new THREE.BoxGeometry(0.22, 0.12, 0.38), obsidian, { pos: [0, -0.06, 0.08] }));
  }

  // Gigantic iron-studded kanabo war club
  const kanabo = createKanabo(ctx, 1.95);
  kanabo.group.position.set(0, -0.08, 0.06);
  kanabo.group.rotation.set(Math.PI * 0.48, 0, 0);
  skel.rightHand.add(kanabo.group);

  // Phase-2 Volcanic Aura Ring
  const auraMat = ctx.basicMat({
    color: 0xff4400,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const auraRing = ctx.makeMesh(new THREE.RingGeometry(0.85, 1.35, 28), auraMat, {
    pos: [0, 0.08, 0],
    rot: [-Math.PI * 0.5, 0, 0],
    castShadow: false,
  });
  skel.root.add(auraRing);

  const slashTrail = createSlashTrail(ctx, skel.root, 14);
  slashTrail.setPalette(0xff7722, 0x991100);

  return createBossBaseAnimator(skel, ctx, {
    scale: s,
    strideScale: 0.95,
    weaponTip: kanabo.bladeTip,
    weaponBase: kanabo.bladeBase,
    slashTrail,
    onPhaseChange(p) {
      const hot = p >= 2;
      ctx.updateBaseEmissive(emberMat, hot ? 0xff6600 : 0xff3b08, hot ? 3.2 : 1.5);
      ctx.updateBaseEmissive(kanabo.magmaMat, hot ? 0xff7711 : 0xff3b08, hot ? 2.6 : 0.9);
      auraMat.opacity = hot ? 0.52 : 0.0;
    },
    onUpdate({ time, phaseLevel }) {
      if (phaseLevel >= 2) {
        auraRing.rotation.z = time * 1.4;
        auraMat.opacity = 0.42 + Math.sin(time * 5) * 0.14;
      }
    },
  });
}

// --- Boss 1: Kitsune-no-Kage (2.4m tall, 9 articulated tails + 4 orbiting spirit orbs) ---
function createKitsuneNoKage() {
  const ctx = createRigContext();
  const s = 1.28; // ~2.4m tall
  const skel = createHumanoidSkeleton(s, {
    hipY: 1.04,
    shoulderX: 0.19,
    upperArmLen: 0.27,
    forearmLen: 0.26,
  });

  const silkWhite = ctx.physMat({ color: 0xf4efe8, roughness: 0.42, metalness: 0.04, sheen: 0.6 });
  const silkCrimson = ctx.physMat({ color: 0xb01828, roughness: 0.45, metalness: 0.06, sheen: 0.5 });
  const goldMat = ctx.stdMat({ color: 0xe6be5a, metalness: 0.88, roughness: 0.24 });
  const maskMat = ctx.physMat({ color: 0xfaf7f2, roughness: 0.22, clearcoat: 0.7 });
  const spiritCyan = ctx.stdMat({
    color: 0x88fff5,
    emissive: 0x22ddcc,
    emissiveIntensity: 1.6,
    transparent: true,
    opacity: 0.72,
    roughness: 0.2,
  }, false);
  const tailBaseMat = ctx.stdMat({
    color: 0xffeef2,
    emissive: 0x22bbcc,
    emissiveIntensity: 0.65,
    transparent: true,
    opacity: 0.76,
    roughness: 0.3,
  }, false);

  // Flowing crimson-and-white silken robes
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.18, 0.46, 1.15, 14), silkCrimson, {
    pos: [0, -0.52, 0],
  }));
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.21, 0.34, 0.55, 12), silkWhite, {
    pos: [0, -0.22, 0.03],
  }));
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.22, 0.23, 0.16, 12), goldMat, {
    pos: [0, 0.04, 0],
  }));

  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.2, 0.17, 0.32, 10), silkWhite, { pos: [0, 0.12, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.CylinderGeometry(0.22, 0.19, 0.32, 10), silkWhite, { pos: [0, 0.1, 0] }));
  // Crimson shrine collar
  skel.chest.add(ctx.makeMesh(new THREE.TorusGeometry(0.14, 0.032, 8, 16), silkCrimson, {
    pos: [0, 0.24, 0.02],
    rot: [Math.PI * 0.55, 0, 0],
  }));

  // Wide flowing furisode sleeves
  for (const side of [-1, 1]) {
    const upper = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const fore = side < 0 ? skel.leftForearm : skel.rightForearm;
    const hand = side < 0 ? skel.leftHand : skel.rightHand;
    upper.add(ctx.makeMesh(new THREE.CylinderGeometry(0.08, 0.12, 0.36, 8), silkWhite, { pos: [0, -0.18, 0] }));
    fore.add(ctx.makeMesh(new THREE.ConeGeometry(0.18, 0.42, 10), silkCrimson, {
      pos: [0, -0.2, -0.05],
      rot: [0.15, 0, 0],
    }));
    hand.add(ctx.makeMesh(new THREE.SphereGeometry(0.055, 8, 8), spiritCyan, { castShadow: false }));
  }

  // Carved white Kitsune mask + tall fox ears
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.145, 14, 12), maskMat, { pos: [0, 0.12, 0] }));
  // Fox snout
  skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.072, 0.16, 6), maskMat, {
    pos: [0, 0.09, 0.16],
    rot: [Math.PI * 0.5, 0, 0],
  }));
  // Crimson eye markings + ears
  for (const sx of [-1, 1]) {
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.055, 0.014, 0.02), silkCrimson, {
      pos: [sx * 0.055, 0.145, 0.132],
      rot: [0, sx * 0.3, -sx * 0.28],
    }));
    skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.055, 0.24, 6), maskMat, {
      pos: [sx * 0.085, 0.3, 0.01],
      rot: [-0.08, 0, -sx * 0.22],
    }));
    skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.032, 0.16, 5), silkCrimson, {
      pos: [sx * 0.085, 0.29, 0.032],
      rot: [-0.08, 0, -sx * 0.22],
    }));
  }

  // 9 Articulated Fanning Translucent Spirit Tails (3 segments each)
  const tails = [];
  for (let i = 0; i < 9; i++) {
    const frac = (i - 4) / 4; // -1 .. +1
    const basePivot = new THREE.Group();
    basePivot.position.set(frac * 0.14, -0.04, -0.18);
    basePivot.rotation.set(0.35 + Math.abs(frac) * 0.15, frac * 0.25, -frac * 0.95);
    skel.hips.add(basePivot);

    const segs = [];
    let parent = basePivot;
    for (let j = 0; j < 3; j++) {
      const seg = new THREE.Group();
      if (j > 0) seg.position.set(0, 0.38, -0.05);
      const radTop = j === 2 ? 0.015 : 0.095 - j * 0.02;
      const radBot = j === 0 ? 0.055 : 0.095 - (j - 1) * 0.02;
      const mat = j === 2 ? spiritCyan : tailBaseMat;
      seg.add(ctx.makeMesh(new THREE.CylinderGeometry(radTop, radBot, 0.42, 8), mat, {
        pos: [0, 0.21, 0],
        castShadow: false,
      }));
      parent.add(seg);
      segs.push(seg);
      parent = seg;
    }
    tails.push({ basePivot, segs, frac });
  }

  // 4 Orbiting Cyan-Gold Spirit Fire Orbs
  const orbGroup = new THREE.Group();
  orbGroup.position.set(0, 1.45, 0);
  skel.root.add(orbGroup);
  const orbs = [];
  const orbCoreMat = ctx.basicMat({ color: 0xffe999 });
  const orbHaloMat = ctx.basicMat({
    color: 0x22ffee,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (let i = 0; i < 4; i++) {
    const o = new THREE.Group();
    o.add(ctx.makeMesh(new THREE.SphereGeometry(0.08, 10, 8), orbCoreMat, { castShadow: false }));
    o.add(ctx.makeMesh(new THREE.SphereGeometry(0.15, 10, 8), orbHaloMat, { castShadow: false }));
    orbGroup.add(o);
    orbs.push(o);
  }

  // Spirit claw tip marker + slash trail
  const weaponBase = new THREE.Object3D();
  weaponBase.position.set(0, 0, 0);
  const weaponTip = new THREE.Object3D();
  weaponTip.position.set(0, -0.45, 0.35);
  skel.rightHand.add(weaponBase, weaponTip);

  const slashTrail = createSlashTrail(ctx, skel.root, 16);
  slashTrail.setPalette(0x99ffee, 0xffcc44);

  return createBossBaseAnimator(skel, ctx, {
    scale: s,
    weaponTip,
    weaponBase,
    slashTrail,
    onPhaseChange(p) {
      const p2 = p >= 2;
      ctx.updateBaseEmissive(spiritCyan, p2 ? 0x66ffee : 0x22ddcc, p2 ? 2.8 : 1.6);
      ctx.updateBaseEmissive(tailBaseMat, p2 ? 0x44eedd : 0x22bbcc, p2 ? 1.4 : 0.65);
    },
    onUpdate({ time, phaseLevel, pose }) {
      // Ethereal hovering
      pose.hipOffsetY = (pose.hipOffsetY || 0) + 0.14 + Math.sin(time * 2.4) * 0.08;
      const tailSpeed = phaseLevel >= 2 ? 3.8 : 2.2;
      for (let i = 0; i < tails.length; i++) {
        const t = tails[i];
        t.basePivot.rotation.x = 0.45 + Math.sin(time * tailSpeed + i * 0.55) * 0.18;
        t.segs[1].rotation.x = 0.25 + Math.sin(time * tailSpeed + i * 0.55 - 0.8) * 0.26;
        t.segs[2].rotation.x = 0.2 + Math.sin(time * tailSpeed + i * 0.55 - 1.5) * 0.32;
        t.segs[1].rotation.z = Math.cos(time * 1.7 + i) * 0.12;
      }
      const orbSpeed = phaseLevel >= 2 ? 2.6 : 1.4;
      const orbRad = phaseLevel >= 2 ? 1.25 : 0.92;
      for (let i = 0; i < orbs.length; i++) {
        const a = time * orbSpeed + (i / 4) * Math.PI * 2;
        orbs[i].position.set(
          Math.cos(a) * orbRad,
          Math.sin(time * 2.5 + i * 1.5) * 0.28,
          Math.sin(a) * orbRad
        );
      }
    },
  });
}

// --- Boss 2: Iron Shogunate Karakuri (3.3m tall, rotating brass gears, furnace core, twin piston hammers) ---
function createIronShogunateKarakuri() {
  const ctx = createRigContext();
  const s = 1.78; // ~3.3m tall
  const skel = createHumanoidSkeleton(s, {
    hipY: 0.92,
    shoulderX: 0.33,
    shoulderY: 0.2,
    upperArmLen: 0.3,
    forearmLen: 0.3,
    hipX: 0.16,
  });

  const bronze = ctx.physMat({ color: 0x8f6b3e, metalness: 0.82, roughness: 0.34, clearcoat: 0.3 });
  const darkIron = ctx.stdMat({ color: 0x2c2f36, metalness: 0.86, roughness: 0.42 });
  const brightBrass = ctx.stdMat({ color: 0xd9a94c, metalness: 0.92, roughness: 0.24 });
  const furnaceMat = ctx.stdMat({
    color: 0xff8822,
    emissive: 0xff5500,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  }, false);

  // Heavy riveted chassis
  skel.hips.add(ctx.makeMesh(new THREE.BoxGeometry(0.68, 0.32, 0.48), darkIron));
  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.32, 0.28, 0.4, 8), darkIron, { pos: [0, 0.14, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.92, 0.68, 0.62), bronze, { pos: [0, 0.22, 0] }));
  // Glowing furnace core in torso with iron grate bars
  skel.chest.add(ctx.makeMesh(new THREE.SphereGeometry(0.22, 12, 10), furnaceMat, {
    pos: [0, 0.18, 0.24],
    castShadow: false,
  }));
  for (let i = -2; i <= 2; i++) {
    skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.025, 0.38, 0.04), darkIron, {
      pos: [i * 0.07, 0.18, 0.33],
    }));
  }

  // Mechanical armored head with glowing furnace visor slit
  skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.32, 0.34, 0.34), bronze, { pos: [0, 0.18, 0] }));
  skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.24, 0.045, 0.04), furnaceMat, {
    pos: [0, 0.2, 0.17],
    castShadow: false,
  }));
  skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.04, 0.26, 0.04), brightBrass, {
    pos: [0, 0.42, 0.08],
    rot: [-0.2, 0, 0],
  }));

  // Visibly Rotating Interlocking Brass Gears on its back
  const gears = [];
  const gearSpecs = [
    { pos: [-0.22, 0.28, -0.36], r: 0.26, teeth: 10, dir: 1 },
    { pos: [0.22, 0.26, -0.36], r: 0.22, teeth: 9, dir: -1.12 },
    { pos: [0.0, 0.58, -0.37], r: 0.19, teeth: 8, dir: -1.25 },
    { pos: [0.0, -0.02, -0.37], r: 0.17, teeth: 8, dir: 1.4 },
  ];
  for (const gs of gearSpecs) {
    const g = createGearMesh(ctx, gs.r, gs.teeth, 0.055, brightBrass, darkIron);
    g.position.set(gs.pos[0], gs.pos[1], gs.pos[2]);
    skel.chest.add(g);
    gears.push({ mesh: g, dir: gs.dir });
  }

  // Twin Hydraulic Piston War-Hammers
  const pistons = [];
  let rightHammerTip = null;
  let rightHammerBase = null;
  for (const side of [-1, 1]) {
    const sh = side < 0 ? skel.leftShoulder : skel.rightShoulder;
    const upper = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const fore = side < 0 ? skel.leftForearm : skel.rightForearm;
    const hand = side < 0 ? skel.leftHand : skel.rightHand;

    sh.add(ctx.makeMesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 10), bronze, {
      pos: [side * 0.1, 0.04, 0],
      rot: [0, 0, Math.PI * 0.5],
    }));
    upper.add(ctx.makeMesh(new THREE.CylinderGeometry(0.13, 0.11, 0.52, 8), darkIron, { pos: [0, -0.26, 0] }));
    fore.add(ctx.makeMesh(new THREE.CylinderGeometry(0.15, 0.14, 0.44, 8), bronze, { pos: [0, -0.22, 0] }));

    // Telescoping hydraulic piston + massive anvil war-hammer
    const piston = new THREE.Group();
    piston.add(ctx.makeMesh(new THREE.CylinderGeometry(0.065, 0.065, 0.42, 8), brightBrass, { pos: [0, -0.18, 0] }));
    piston.add(ctx.makeMesh(new THREE.BoxGeometry(0.32, 0.34, 0.46), darkIron, { pos: [0, -0.42, 0.04] }));
    piston.add(ctx.makeMesh(new THREE.BoxGeometry(0.34, 0.08, 0.48), furnaceMat, {
      pos: [0, -0.42, 0.04],
      castShadow: false,
    }));
    hand.add(piston);
    pistons.push(piston);

    if (side === 1) {
      rightHammerBase = new THREE.Object3D();
      rightHammerBase.position.set(0, -0.2, 0);
      rightHammerTip = new THREE.Object3D();
      rightHammerTip.position.set(0, -0.58, 0.2);
      piston.add(rightHammerBase, rightHammerTip);
    }

    const thigh = side < 0 ? skel.leftThigh : skel.rightThigh;
    const shin = side < 0 ? skel.leftShin : skel.rightShin;
    const foot = side < 0 ? skel.leftFoot : skel.rightFoot;
    thigh.add(ctx.makeMesh(new THREE.BoxGeometry(0.26, 0.72, 0.28), darkIron, { pos: [0, -0.36, 0] }));
    shin.add(ctx.makeMesh(new THREE.BoxGeometry(0.28, 0.72, 0.32), bronze, { pos: [0, -0.36, 0] }));
    foot.add(ctx.makeMesh(new THREE.BoxGeometry(0.32, 0.14, 0.48), darkIron, { pos: [0, -0.07, 0.08] }));
  }

  const slashTrail = createSlashTrail(ctx, skel.root, 12);
  slashTrail.setPalette(0xffaa33, 0xff4400);

  return createBossBaseAnimator(skel, ctx, {
    scale: s,
    strideScale: 0.85,
    weaponTip: rightHammerTip,
    weaponBase: rightHammerBase,
    slashTrail,
    onPhaseChange(p) {
      const hot = p >= 2;
      ctx.updateBaseEmissive(furnaceMat, hot ? 0xff7711 : 0xff5500, hot ? 3.8 : 2.2);
    },
    onUpdate({ state, dt, time, phaseLevel }) {
      const gearSpeed = (phaseLevel >= 2 ? 3.4 : 1.45) * (state.startsWith('attack') ? 2.2 : 1.0);
      for (let i = 0; i < gears.length; i++) {
        gears[i].mesh.rotation.z += dt * gearSpeed * gears[i].dir;
      }
      // Piston extension during attacks
      const ext = state.startsWith('attack') || state === 'leap' ? -0.18 : Math.sin(time * 3) * 0.03;
      for (let i = 0; i < pistons.length; i++) {
        pistons[i].position.y = damp(pistons[i].position.y, ext, 14, dt);
      }
    },
  });
}

// --- Boss 3: Yuki-no-Kenshi (2.2m tall, frost armor, wide snow kasa, crystalline odachi, orbiting ice shards) ---
function createYukiNoKenshi() {
  const ctx = createRigContext();
  const s = 1.19; // ~2.2m tall
  const skel = createHumanoidSkeleton(s, { hipY: 0.98, shoulderX: 0.21 });

  const frostArmor = ctx.physMat({
    color: 0xdceeff,
    metalness: 0.45,
    roughness: 0.18,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
  });
  const glacierBlue = ctx.physMat({
    color: 0x4b8ec4,
    metalness: 0.55,
    roughness: 0.22,
    clearcoat: 0.8,
  });
  const iceCrystal = ctx.physMat({
    color: 0xa8e8ff,
    emissive: 0x33b8ff,
    emissiveIntensity: 1.0,
    roughness: 0.1,
    metalness: 0.2,
    transparent: true,
    opacity: 0.84,
  }, false);
  const frostCloakMat = ctx.stdMat({
    color: 0xcce4f6,
    roughness: 0.78,
    side: THREE.DoubleSide,
  });

  // Frost-samurai armor
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.18, 0.22, 0.2, 10), glacierBlue));
  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.2, 0.17, 0.28, 10), frostArmor, { pos: [0, 0.11, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.42, 0.3, 0.28), frostArmor, { pos: [0, 0.1, 0] }));
  // Ice crystal growths on shoulders & chest
  for (const sx of [-1, 1]) {
    const sh = sx < 0 ? skel.leftShoulder : skel.rightShoulder;
    sh.add(createSode(ctx, frostArmor, iceCrystal, glacierBlue, sx, 1.12));
    sh.add(ctx.makeMesh(new THREE.ConeGeometry(0.055, 0.26, 5), iceCrystal, {
      pos: [sx * 0.12, 0.14, -0.02],
      rot: [0.1, 0, -sx * 0.45],
      castShadow: false,
    }));
  }

  // Head + wide conical snow kasa hat
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.125, 12, 10), glacierBlue, { pos: [0, 0.1, 0] }));
  for (const sx of [-1, 1]) {
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.036, 0.012, 0.02), iceCrystal, {
      pos: [sx * 0.04, 0.11, 0.118],
      castShadow: false,
    }));
  }
  const kasa = createKasaHat(ctx, 0.46, 0.17, frostArmor, iceCrystal);
  kasa.position.set(0, 0.17, 0);
  skel.head.add(kasa);

  // Billowing frost cloak (3 articulated panels)
  const cloakPanels = [];
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Group();
    p.position.set((i - 1) * 0.16, 0.22, -0.15);
    p.add(ctx.makeMesh(new THREE.BoxGeometry(0.17, 1.12, 0.02), frostCloakMat, { pos: [0, -0.56, 0] }));
    skel.chest.add(p);
    cloakPanels.push(p);
  }

  // Limbs
  for (const side of [-1, 1]) {
    const u = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const f = side < 0 ? skel.leftForearm : skel.rightForearm;
    const t = side < 0 ? skel.leftThigh : skel.rightThigh;
    const sh = side < 0 ? skel.leftShin : skel.rightShin;
    const ft = side < 0 ? skel.leftFoot : skel.rightFoot;
    u.add(ctx.makeMesh(new THREE.CylinderGeometry(0.068, 0.058, 0.3, 8), glacierBlue, { pos: [0, -0.15, 0] }));
    f.add(ctx.makeMesh(new THREE.CylinderGeometry(0.058, 0.048, 0.28, 8), frostArmor, { pos: [0, -0.14, 0] }));
    t.add(ctx.makeMesh(new THREE.CylinderGeometry(0.12, 0.14, 0.5, 8), glacierBlue, { pos: [0, -0.25, 0] }));
    sh.add(ctx.makeMesh(new THREE.CylinderGeometry(0.08, 0.062, 0.48, 8), frostArmor, { pos: [0, -0.24, 0] }));
    ft.add(ctx.makeMesh(new THREE.BoxGeometry(0.11, 0.06, 0.24), glacierBlue, { pos: [0, -0.03, 0.05] }));
  }

  // Extraordinarily long crystalline Odachi greatsword (~2.05m blade)
  const odachi = createKatana(ctx, {
    bladeLength: 1.95,
    bladeWidth: 0.048,
    hiltLength: 0.42,
    curvature: 0.09,
    bladeColor: 0x7fd8ff,
    edgeColor: 0xe6fbff,
    edgeEmissive: 0x44ccff,
    edgeEmissiveIntensity: 1.25,
    tsubaColor: 0xbce8ff,
    hiltColor: 0x204870,
  });
  odachi.group.position.set(0, -0.05, 0.04);
  odachi.group.rotation.set(Math.PI * 0.48, 0, 0);
  skel.rightHand.add(odachi.group);

  // 6 Orbiting Ice Shards
  const shardGroup = new THREE.Group();
  shardGroup.position.set(0, 1.35, 0);
  skel.root.add(shardGroup);
  const shards = [];
  for (let i = 0; i < 6; i++) {
    const sh = ctx.makeMesh(new THREE.OctahedronGeometry(0.1, 0), iceCrystal, {
      scale: [0.55, 1.9, 0.55],
      castShadow: false,
    });
    shardGroup.add(sh);
    shards.push(sh);
  }

  const slashTrail = createSlashTrail(ctx, skel.root, 18);
  slashTrail.setPalette(0xd8f8ff, 0x2299ff);

  return createBossBaseAnimator(skel, ctx, {
    scale: s,
    weaponTip: odachi.bladeTip,
    weaponBase: odachi.bladeBase,
    slashTrail,
    onPhaseChange(p) {
      const p2 = p >= 2;
      ctx.updateBaseEmissive(iceCrystal, p2 ? 0x66e0ff : 0x33b8ff, p2 ? 2.4 : 1.0);
    },
    onUpdate({ time, phaseLevel }) {
      const spd = phaseLevel >= 2 ? 3.2 : 1.35;
      const rad = phaseLevel >= 2 ? 1.25 : 0.92;
      for (let i = 0; i < shards.length; i++) {
        const a = time * spd + (i / shards.length) * Math.PI * 2;
        shards[i].position.set(
          Math.cos(a) * rad,
          Math.sin(time * 2.1 + i * 1.1) * 0.35,
          Math.sin(a) * rad
        );
        shards[i].rotation.y = -a;
        shards[i].rotation.z = Math.sin(time * 3 + i) * 0.35;
      }
      for (let i = 0; i < cloakPanels.length; i++) {
        cloakPanels[i].rotation.x = 0.22 + Math.sin(time * 3.1 - i * 0.5) * 0.14;
      }
    },
  });
}

// --- Boss 4: Lord Akatsuki (2.15m tall, vermilion-gold o-yoroi, scarlet cape, dual flame katana) ---
function createLordAkatsuki() {
  const ctx = createRigContext();
  const s = 1.16; // ~2.15m tall
  const skel = createHumanoidSkeleton(s, { hipY: 0.96, shoulderX: 0.22 });

  const vermilion = ctx.physMat({
    color: 0xb81d18,
    metalness: 0.52,
    roughness: 0.26,
    clearcoat: 0.72,
  });
  const gold = ctx.stdMat({ color: 0xe2b144, metalness: 0.92, roughness: 0.22 });
  const darkUnder = ctx.stdMat({ color: 0x1a1214, roughness: 0.85 });
  const capeMat = ctx.stdMat({ color: 0xa61218, roughness: 0.78, side: THREE.DoubleSide });
  const flameGlow = ctx.stdMat({
    color: 0xff6622,
    emissive: 0xff3300,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  }, false);

  // Regal O-Yoroi box armor
  skel.hips.add(ctx.makeMesh(new THREE.BoxGeometry(0.42, 0.22, 0.34), vermilion));
  skel.torso.add(ctx.makeMesh(new THREE.BoxGeometry(0.38, 0.28, 0.28), vermilion, { pos: [0, 0.12, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.46, 0.32, 0.32), vermilion, { pos: [0, 0.1, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.48, 0.032, 0.34), gold, { pos: [0, 0.24, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.48, 0.028, 0.34), gold, { pos: [0, -0.04, 0] }));

  // Horned Vermilion-and-Gold Kabuto
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.135, 14, 12), vermilion, { pos: [0, 0.11, 0] }));
  skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.16, 0.11, 0.06), darkUnder, { pos: [0, 0.08, 0.11] }));
  for (const sx of [-1, 1]) {
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.036, 0.012, 0.02), flameGlow, {
      pos: [sx * 0.038, 0.11, 0.138],
      castShadow: false,
    }));
    // Sweeping golden kuwagata horns
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.026, 0.28, 0.016), gold, {
      pos: [sx * 0.1, 0.28, 0.08],
      rot: [0.15, 0, -sx * 0.55],
    }));
  }

  // Dramatic flowing scarlet war-cape (3 chained segments)
  const capeSegs = [];
  let cParent = skel.chest;
  for (let i = 0; i < 3; i++) {
    const seg = new THREE.Group();
    seg.position.set(0, i === 0 ? 0.24 : -0.4, i === 0 ? -0.17 : 0);
    seg.add(ctx.makeMesh(new THREE.BoxGeometry(0.56 + i * 0.08, 0.42, 0.02), capeMat, { pos: [0, -0.21, 0] }));
    if (i === 2) {
      seg.add(ctx.makeMesh(new THREE.BoxGeometry(0.74, 0.035, 0.024), gold, { pos: [0, -0.41, 0] }));
    }
    cParent.add(seg);
    capeSegs.push(seg);
    cParent = seg;
  }

  // Shoulders & Limbs
  for (const side of [-1, 1]) {
    const sh = side < 0 ? skel.leftShoulder : skel.rightShoulder;
    sh.add(createSode(ctx, vermilion, gold, darkUnder, side, 1.15));
    const u = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const f = side < 0 ? skel.leftForearm : skel.rightForearm;
    const t = side < 0 ? skel.leftThigh : skel.rightThigh;
    const shin = side < 0 ? skel.leftShin : skel.rightShin;
    const ft = side < 0 ? skel.leftFoot : skel.rightFoot;
    u.add(ctx.makeMesh(new THREE.CylinderGeometry(0.068, 0.06, 0.3, 8), darkUnder, { pos: [0, -0.15, 0] }));
    f.add(ctx.makeMesh(new THREE.CylinderGeometry(0.062, 0.05, 0.28, 8), vermilion, { pos: [0, -0.14, 0] }));
    t.add(ctx.makeMesh(new THREE.CylinderGeometry(0.12, 0.135, 0.48, 8), darkUnder, { pos: [0, -0.24, 0] }));
    shin.add(ctx.makeMesh(new THREE.CylinderGeometry(0.082, 0.064, 0.46, 8), vermilion, { pos: [0, -0.23, 0] }));
    ft.add(ctx.makeMesh(new THREE.BoxGeometry(0.11, 0.06, 0.23), darkUnder, { pos: [0, -0.03, 0.05] }));
  }

  // Dual Flame-Etched Katana (both hands!)
  const katanaR = createKatana(ctx, {
    bladeLength: 1.12,
    bladeColor: 0x241012,
    edgeColor: 0xff5522,
    edgeEmissive: 0xff2200,
    edgeEmissiveIntensity: 1.35,
    tsubaColor: 0xe2b144,
    hiltColor: 0x6b0e12,
  });
  katanaR.group.position.set(0, -0.04, 0.04);
  katanaR.group.rotation.set(Math.PI * 0.48, 0, 0);
  skel.rightHand.add(katanaR.group);

  const katanaL = createKatana(ctx, {
    bladeLength: 1.06,
    bladeColor: 0x241012,
    edgeColor: 0xff5522,
    edgeEmissive: 0xff2200,
    edgeEmissiveIntensity: 1.35,
    tsubaColor: 0xe2b144,
    hiltColor: 0x6b0e12,
  });
  katanaL.group.position.set(0, -0.04, 0.04);
  katanaL.group.rotation.set(Math.PI * 0.48, 0, 0);
  skel.leftHand.add(katanaL.group);

  const slashTrailR = createSlashTrail(ctx, skel.root, 16);
  slashTrailR.setPalette(0xff6622, 0xcc0011);
  const slashTrailL = createSlashTrail(ctx, skel.root, 16);
  slashTrailL.setPalette(0xff8833, 0xbb0011);

  return createBossBaseAnimator(skel, ctx, {
    scale: s,
    weaponTip: katanaR.bladeTip,
    weaponBase: katanaR.bladeBase,
    slashTrail: slashTrailR,
    onPhaseChange(p) {
      const p2 = p >= 2;
      ctx.updateBaseEmissive(katanaR.edgeMat, p2 ? 0xff4400 : 0xff2200, p2 ? 2.6 : 1.35);
      ctx.updateBaseEmissive(katanaL.edgeMat, p2 ? 0xff4400 : 0xff2200, p2 ? 2.6 : 1.35);
    },
    onUpdate({ time, dt, trailActive, phaseLevel }) {
      const wSpd = phaseLevel >= 2 ? 4.4 : 2.8;
      for (let i = 0; i < capeSegs.length; i++) {
        capeSegs[i].rotation.x = (i === 0 ? 0.25 : 0.08) + Math.sin(time * wSpd - i * 0.8) * 0.16;
      }
      if (trailActive || slashTrailL.mesh.visible) {
        skel.root.updateMatrixWorld(true);
        katanaL.bladeTip.getWorldPosition(_v1);
        katanaL.bladeBase.getWorldPosition(_v2);
        slashTrailL.update(trailActive, _v1, _v2, dt);
      }
    },
  });
}

// --- Boss 5: Kurogane Munetaka (The Undying Shogun, 2.75m tall, Solar Eclipse Halo, Golden Naginata) ---
function createKuroganeMunetaka() {
  const ctx = createRigContext();
  const s = 1.48; // ~2.75m tall
  const skel = createHumanoidSkeleton(s, { hipY: 0.96, shoulderX: 0.24 });

  const gildedObsidian = ctx.physMat({
    color: 0x111218,
    metalness: 0.72,
    roughness: 0.22,
    clearcoat: 0.85,
  });
  const imperialGold = ctx.physMat({
    color: 0xf0c24b,
    metalness: 0.94,
    roughness: 0.2,
    clearcoat: 0.4,
  });
  const solarCorona = ctx.stdMat({
    color: 0xffe077,
    emissive: 0xffaa11,
    emissiveIntensity: 2.2,
    roughness: 0.18,
  }, false);
  const eclipseCore = ctx.stdMat({ color: 0x050508, roughness: 0.95, metalness: 0.1 });
  const mantleMat = ctx.stdMat({ color: 0x16121a, roughness: 0.85, side: THREE.DoubleSide });

  // Gilded obsidian imperial armor
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.24, 0.28, 0.26, 12), gildedObsidian));
  skel.hips.add(ctx.makeMesh(new THREE.TorusGeometry(0.26, 0.024, 8, 18), imperialGold, {
    pos: [0, 0.08, 0],
    rot: [Math.PI * 0.5, 0, 0],
  }));
  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.26, 0.22, 0.34, 12), gildedObsidian, { pos: [0, 0.14, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.56, 0.4, 0.38), gildedObsidian, { pos: [0, 0.14, 0] }));
  // Imperial solar chest crest
  skel.chest.add(ctx.makeMesh(new THREE.TorusGeometry(0.12, 0.02, 8, 18), solarCorona, {
    pos: [0, 0.15, 0.2],
    castShadow: false,
  }));

  // Imperial Crown-Kabuto with Eclipsed Sun Crest
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.165, 14, 12), gildedObsidian, { pos: [0, 0.13, 0] }));
  skel.head.add(ctx.makeMesh(new THREE.CylinderGeometry(0.18, 0.16, 0.06, 12), imperialGold, { pos: [0, 0.24, 0] }));
  skel.head.add(ctx.makeMesh(new THREE.TorusGeometry(0.085, 0.016, 8, 16), solarCorona, {
    pos: [0, 0.36, 0.1],
    castShadow: false,
  }));
  for (const sx of [-1, 1]) {
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.048, 0.015, 0.02), solarCorona, {
      pos: [sx * 0.05, 0.14, 0.16],
      castShadow: false,
    }));
  }

  // Monumental Floating Golden Solar Eclipse Halo behind shoulders
  const haloGroup = new THREE.Group();
  haloGroup.position.set(0, 0.32, -0.34);
  skel.chest.add(haloGroup);

  const haloDisc = ctx.makeMesh(new THREE.CylinderGeometry(0.46, 0.46, 0.03, 24), eclipseCore, {
    rot: [Math.PI * 0.5, 0, 0],
    castShadow: false,
  });
  const haloCorona = ctx.makeMesh(new THREE.TorusGeometry(0.54, 0.042, 10, 32), solarCorona, {
    castShadow: false,
  });
  const haloOuter = ctx.makeMesh(new THREE.TorusGeometry(0.74, 0.02, 8, 36), imperialGold, {
    castShadow: false,
  });
  haloGroup.add(haloDisc, haloCorona, haloOuter);

  const spokeGroup = new THREE.Group();
  haloGroup.add(spokeGroup);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    spokeGroup.add(ctx.makeMesh(new THREE.ConeGeometry(0.036, 0.24, 4), solarCorona, {
      pos: [Math.cos(a) * 0.84, Math.sin(a) * 0.84, 0],
      rot: [0, 0, a - Math.PI * 0.5],
      castShadow: false,
    }));
  }

  // Imperial mantle
  const mantle = new THREE.Group();
  mantle.position.set(0, 0.28, -0.2);
  mantle.add(ctx.makeMesh(new THREE.BoxGeometry(0.72, 1.35, 0.025), mantleMat, { pos: [0, -0.68, 0] }));
  skel.chest.add(mantle);

  // Shoulders & Limbs
  for (const side of [-1, 1]) {
    const sh = side < 0 ? skel.leftShoulder : skel.rightShoulder;
    sh.add(createSode(ctx, gildedObsidian, imperialGold, solarCorona, side, 1.45));
    const u = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const f = side < 0 ? skel.leftForearm : skel.rightForearm;
    const t = side < 0 ? skel.leftThigh : skel.rightThigh;
    const shin = side < 0 ? skel.leftShin : skel.rightShin;
    const ft = side < 0 ? skel.leftFoot : skel.rightFoot;
    u.add(ctx.makeMesh(new THREE.CylinderGeometry(0.09, 0.078, 0.4, 8), gildedObsidian, { pos: [0, -0.2, 0] }));
    f.add(ctx.makeMesh(new THREE.CylinderGeometry(0.08, 0.068, 0.38, 8), imperialGold, { pos: [0, -0.19, 0] }));
    t.add(ctx.makeMesh(new THREE.CylinderGeometry(0.15, 0.165, 0.62, 8), gildedObsidian, { pos: [0, -0.31, 0] }));
    shin.add(ctx.makeMesh(new THREE.CylinderGeometry(0.11, 0.085, 0.6, 8), gildedObsidian, { pos: [0, -0.3, 0] }));
    ft.add(ctx.makeMesh(new THREE.BoxGeometry(0.15, 0.08, 0.3), imperialGold, { pos: [0, -0.04, 0.06] }));
  }

  // Radiant Twin-Edged Golden Naginata / Solar Blade
  const naginata = createNaginata(ctx, {
    shaftLength: 1.9,
    bladeLength: 0.82,
    shaftColor: 0x16141a,
    bladeColor: 0xffe488,
    emissive: 0xffaa11,
    emissiveIntensity: 1.6,
    trimColor: 0xf0c24b,
  });
  naginata.group.position.set(0, -0.06, 0.06);
  naginata.group.rotation.set(Math.PI * 0.45, 0, 0);
  skel.rightHand.add(naginata.group);

  // Phase 2/3 Eclipse Ground Aura
  const eclipseAuraMat = ctx.basicMat({
    color: 0xffbb22,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const eclipseAura = ctx.makeMesh(new THREE.RingGeometry(0.95, 1.55, 36), eclipseAuraMat, {
    pos: [0, 0.06, 0],
    rot: [-Math.PI * 0.5, 0, 0],
    castShadow: false,
  });
  skel.root.add(eclipseAura);

  const slashTrail = createSlashTrail(ctx, skel.root, 18);
  slashTrail.setPalette(0xfff5bb, 0xff9911);

  return createBossBaseAnimator(skel, ctx, {
    scale: s,
    weaponTip: naginata.bladeTip,
    weaponBase: naginata.bladeBase,
    slashTrail,
    onPhaseChange(p) {
      if (p >= 3) {
        ctx.updateBaseEmissive(solarCorona, 0xff4411, 3.6);
        ctx.updateBaseEmissive(naginata.bladeMat, 0xff5511, 2.8);
        eclipseAuraMat.color.setHex(0xff4411);
        eclipseAuraMat.opacity = 0.62;
        slashTrail.setPalette(0xffee99, 0xff2200);
      } else if (p === 2) {
        ctx.updateBaseEmissive(solarCorona, 0xffbb11, 2.9);
        ctx.updateBaseEmissive(naginata.bladeMat, 0xffaa11, 2.2);
        eclipseAuraMat.color.setHex(0xffbb22);
        eclipseAuraMat.opacity = 0.44;
      } else {
        ctx.updateBaseEmissive(solarCorona, 0xffaa11, 2.2);
        eclipseAuraMat.opacity = 0.0;
      }
    },
    onUpdate({ dt, time, phaseLevel }) {
      const hSpd = phaseLevel >= 3 ? 2.4 : phaseLevel === 2 ? 1.35 : 0.65;
      spokeGroup.rotation.z += dt * hSpd;
      haloGroup.position.y = 0.32 + Math.sin(time * 2.0) * 0.04;
      mantle.rotation.x = 0.16 + Math.sin(time * 2.5) * 0.1;
      if (phaseLevel >= 2) {
        eclipseAura.rotation.z -= dt * (phaseLevel >= 3 ? 1.8 : 0.9);
      }
    },
  });
}

export function createBossRig(bossId = 0) {
  const id = clamp(Math.floor(Number(bossId) || 0), 0, 5);
  switch (id) {
    case 0: return createOniKabutoWarden();
    case 1: return createKitsuneNoKage();
    case 2: return createIronShogunateKarakuri();
    case 3: return createYukiNoKenshi();
    case 4: return createLordAkatsuki();
    case 5: return createKuroganeMunetaka();
    default: return createOniKabutoWarden();
  }
}

// ============================================================================
// 3. TEN DISTINCT 3D ENEMY ARCHETYPES (createEnemyRig(enemyKind))
// ============================================================================

function createHumanoidEnemyRig(ctx, skel, opts) {
  let currentState = 'idle';
  let stateTime = 0;
  let walkPhase = 0;

  function updateAnimation(state = 'idle', rawDt = 0.016, time = 0, extra = 0) {
    const dt = clamp(rawDt || 0.016, 0.001, 0.05);
    const moveSpeed = typeof extra === 'number' ? extra : (extra?.moveSpeed ?? 0);
    if (state !== currentState) {
      currentState = state;
      stateTime = 0;
    } else {
      stateTime += dt;
    }

    const pose = {};
    let blendSpeed = 12;
    const breath = Math.sin(time * 2.2);

    switch (state) {
      case 'idle': {
        pose.hipOffsetY = breath * 0.015;
        pose.torso = [0.06 + breath * 0.02, 0, 0];
        pose.leftUpperArm = [0.15, 0, 0.18];
        pose.leftForearm = [-0.45, 0, 0];
        pose.rightUpperArm = [0.22, -0.1, -0.2];
        pose.rightForearm = [-0.52, 0, 0];
        if (opts.idlePose) opts.idlePose(pose, time);
        break;
      }
      case 'walk':
      case 'run': {
        const spd = moveSpeed > 0.05 ? moveSpeed : state === 'run' ? 4.5 : 2.2;
        walkPhase += dt * clamp(spd * 1.8, 2.0, 11.0);
        addGaitToPose(pose, walkPhase, state === 'run' ? 1.0 : 0.7, state === 'run' ? 0.2 : 0.08);
        break;
      }
      case 'telegraph': {
        pose.hipOffsetY = -0.1;
        pose.torso = [-0.18, -0.38, 0];
        pose.rightUpperArm = [-2.05, -0.25, -0.4];
        pose.rightForearm = [-0.5, 0, 0];
        pose.leftUpperArm = [-0.9, 0.2, 0.45];
        if (opts.telegraphPose) opts.telegraphPose(pose, stateTime);
        blendSpeed = 16;
        break;
      }
      case 'attack':
      case 'attack1':
      case 'attack2': {
        const p = clamp(stateTime / 0.5, 0, 1);
        const s = smoothstep(0.18, 0.72, p);
        pose.hipOffsetY = -0.09;
        pose.hips = [0, lerp(-0.42, 0.52, s), 0];
        pose.torso = [lerp(-0.15, 0.38, s), lerp(-0.35, 0.48, s), 0];
        pose.rightUpperArm = [lerp(-2.1, 0.65, s), lerp(-0.2, 0.5, s), lerp(-0.4, 0.25, s)];
        pose.rightForearm = [lerp(-0.5, -0.12, s), 0, 0];
        pose.leftUpperArm = [lerp(-0.6, 0.35, s), 0.2, 0.3];
        if (opts.attackPose) opts.attackPose(pose, p, s);
        blendSpeed = 22;
        break;
      }
      case 'hurt':
      case 'stagger': {
        pose.torso = [-0.32, Math.sin(time * 18) * 0.1, 0];
        pose.leftUpperArm = [-0.35, 0, 0.55];
        pose.rightUpperArm = [-0.3, 0, -0.55];
        blendSpeed = 20;
        break;
      }
      case 'death': {
        const p = smoothstep(0, 0.75, stateTime);
        pose.hipOffsetY = -skel.baseHipY * 0.8 * p;
        pose.hips = [-1.42 * p, 0.15 * p, 0.1 * p];
        pose.leftUpperArm = [0, 0, 0.9 * p];
        pose.rightUpperArm = [0, 0, -0.9 * p];
        blendSpeed = 10;
        break;
      }
      default:
        break;
    }

    if (opts.onUpdate) opts.onUpdate({ state, dt, time, pose });
    blendSkeletonPose(skel, pose, blendSpeed, dt);
  }

  return {
    group: skel.root,
    skeleton: skel,
    updateAnimation,
    setHitFlash: ctx.setHitFlash,
    setPhase() {},
    getWeaponTipWorldPos(v) {
      const out = v || new THREE.Vector3();
      skel.root.updateMatrixWorld(true);
      return (opts.weaponTip || skel.rightHand).getWorldPosition(out);
    },
    getWeaponBaseWorldPos(v) {
      const out = v || new THREE.Vector3();
      skel.root.updateMatrixWorld(true);
      return (opts.weaponBase || skel.rightHand).getWorldPosition(out);
    },
    dispose: ctx.dispose,
  };
}

function buildBasicHumanoidBody(ctx, skel, mats, scale = 1) {
  const { armor, cloth, headMat, eyeMat } = mats;
  skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.15 * scale, 0.16 * scale, 0.16 * scale, 8), cloth));
  skel.torso.add(ctx.makeMesh(new THREE.CylinderGeometry(0.17 * scale, 0.145 * scale, 0.24 * scale, 8), armor, { pos: [0, 0.1 * scale, 0] }));
  skel.chest.add(ctx.makeMesh(new THREE.BoxGeometry(0.35 * scale, 0.26 * scale, 0.23 * scale), armor, { pos: [0, 0.08 * scale, 0] }));
  skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.11 * scale, 10, 8), headMat || armor, { pos: [0, 0.09 * scale, 0] }));
  if (eyeMat) {
    for (const sx of [-1, 1]) {
      skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.028 * scale, 0.01 * scale, 0.015 * scale), eyeMat, {
        pos: [sx * 0.036 * scale, 0.095 * scale, 0.105 * scale],
        castShadow: false,
      }));
    }
  }
  for (const side of [-1, 1]) {
    const u = side < 0 ? skel.leftUpperArm : skel.rightUpperArm;
    const f = side < 0 ? skel.leftForearm : skel.rightForearm;
    const t = side < 0 ? skel.leftThigh : skel.rightThigh;
    const sh = side < 0 ? skel.leftShin : skel.rightShin;
    const ft = side < 0 ? skel.leftFoot : skel.rightFoot;
    u.add(ctx.makeMesh(new THREE.CylinderGeometry(0.055 * scale, 0.048 * scale, 0.26 * scale, 8), cloth, { pos: [0, -0.13 * scale, 0] }));
    f.add(ctx.makeMesh(new THREE.CylinderGeometry(0.048 * scale, 0.04 * scale, 0.24 * scale, 8), armor, { pos: [0, -0.12 * scale, 0] }));
    t.add(ctx.makeMesh(new THREE.CylinderGeometry(0.095 * scale, 0.085 * scale, 0.42 * scale, 8), cloth, { pos: [0, -0.21 * scale, 0] }));
    sh.add(ctx.makeMesh(new THREE.CylinderGeometry(0.068 * scale, 0.052 * scale, 0.4 * scale, 8), armor, { pos: [0, -0.2 * scale, 0] }));
    ft.add(ctx.makeMesh(new THREE.BoxGeometry(0.09 * scale, 0.05 * scale, 0.19 * scale), cloth, { pos: [0, -0.025 * scale, 0.04 * scale] }));
  }
}

// Enemy 4: Spirit Fox (Quadruped spectral glowing fox)
function createSpiritFoxEnemy() {
  const ctx = createRigContext();
  const root = new THREE.Group();
  root.name = 'spiritFox';

  const bodyMat = ctx.stdMat({
    color: 0x99f2ff,
    emissive: 0x22bbdd,
    emissiveIntensity: 1.1,
    transparent: true,
    opacity: 0.78,
    roughness: 0.25,
  }, false);
  const eyeMat = ctx.basicMat({ color: 0xffe055 });

  const body = new THREE.Group();
  body.position.set(0, 0.52, 0);
  root.add(body);
  body.add(ctx.makeMesh(new THREE.CapsuleGeometry(0.16, 0.56, 6, 10), bodyMat, {
    rot: [Math.PI * 0.5, 0, 0],
    castShadow: false,
  }));

  const head = new THREE.Group();
  head.position.set(0, 0.12, 0.42);
  body.add(head);
  head.add(ctx.makeMesh(new THREE.SphereGeometry(0.13, 10, 8), bodyMat, { castShadow: false }));
  head.add(ctx.makeMesh(new THREE.ConeGeometry(0.07, 0.2, 6), bodyMat, {
    pos: [0, -0.02, 0.16],
    rot: [Math.PI * 0.5, 0, 0],
    castShadow: false,
  }));
  for (const sx of [-1, 1]) {
    head.add(ctx.makeMesh(new THREE.ConeGeometry(0.045, 0.18, 5), bodyMat, {
      pos: [sx * 0.075, 0.16, -0.02],
      rot: [-0.1, 0, -sx * 0.2],
      castShadow: false,
    }));
    head.add(ctx.makeMesh(new THREE.SphereGeometry(0.02, 6, 6), eyeMat, {
      pos: [sx * 0.055, 0.03, 0.11],
      castShadow: false,
    }));
  }

  // 4 quadruped legs
  const legs = [];
  const legPos = [
    [-0.12, -0.06, 0.28],
    [0.12, -0.06, 0.28],
    [-0.12, -0.06, -0.26],
    [0.12, -0.06, -0.26],
  ];
  for (const lp of legPos) {
    const leg = new THREE.Group();
    leg.position.set(lp[0], lp[1], lp[2]);
    leg.add(ctx.makeMesh(new THREE.CylinderGeometry(0.042, 0.028, 0.44, 6), bodyMat, {
      pos: [0, -0.22, 0],
      castShadow: false,
    }));
    body.add(leg);
    legs.push(leg);
  }

  // 3-segment bushy spirit tail
  const tailSegs = [];
  let tp = body;
  for (let i = 0; i < 3; i++) {
    const seg = new THREE.Group();
    seg.position.set(0, i === 0 ? 0.04 : 0.06, i === 0 ? -0.36 : -0.24);
    seg.add(ctx.makeMesh(new THREE.ConeGeometry(0.11 - i * 0.025, 0.28, 7), bodyMat, {
      pos: [0, 0.04, -0.12],
      rot: [-Math.PI * 0.42, 0, 0],
      castShadow: false,
    }));
    tp.add(seg);
    tailSegs.push(seg);
    tp = seg;
  }

  const snoutTip = new THREE.Object3D();
  snoutTip.position.set(0, 0, 0.28);
  head.add(snoutTip);

  let walkPhase = 0;
  let stateTime = 0;
  let curState = 'idle';

  return {
    group: root,
    updateAnimation(state = 'idle', rawDt = 0.016, time = 0, extra = 0) {
      const dt = clamp(rawDt || 0.016, 0.001, 0.05);
      const spd = typeof extra === 'number' ? extra : (extra?.moveSpeed ?? 0);
      if (state !== curState) { curState = state; stateTime = 0; } else { stateTime += dt; }

      if (state === 'walk' || state === 'run') {
        walkPhase += dt * clamp((spd > 0.1 ? spd : 4.2) * 2.6, 4, 15);
        const s = Math.sin(walkPhase);
        legs[0].rotation.x = s * 0.65;
        legs[1].rotation.x = -s * 0.65;
        legs[2].rotation.x = -s * 0.65;
        legs[3].rotation.x = s * 0.65;
        body.position.y = damp(body.position.y, 0.54 + Math.abs(s) * 0.08, 14, dt);
        body.rotation.x = damp(body.rotation.x, Math.cos(walkPhase) * 0.12, 12, dt);
      } else if (state === 'attack' || state === 'attack1') {
        const p = clamp(stateTime / 0.45, 0, 1);
        const arc = Math.sin(p * Math.PI);
        body.position.y = damp(body.position.y, 0.52 + arc * 0.45, 18, dt);
        body.rotation.x = damp(body.rotation.x, -0.25 + p * 0.45, 16, dt);
        legs[0].rotation.x = -0.8 * arc;
        legs[1].rotation.x = -0.8 * arc;
        legs[2].rotation.x = 0.7 * arc;
        legs[3].rotation.x = 0.7 * arc;
      } else if (state === 'death') {
        const p = smoothstep(0, 0.6, stateTime);
        body.position.y = damp(body.position.y, 0.16, 8, dt);
        body.rotation.z = damp(body.rotation.z, 1.45 * p, 8, dt);
      } else {
        body.position.y = damp(body.position.y, 0.52 + Math.sin(time * 3) * 0.03, 10, dt);
        body.rotation.x = damp(body.rotation.x, 0, 10, dt);
        for (let i = 0; i < 4; i++) legs[i].rotation.x = damp(legs[i].rotation.x, 0, 10, dt);
      }
      for (let i = 0; i < tailSegs.length; i++) {
        tailSegs[i].rotation.y = Math.sin(time * 4.5 - i * 0.7) * 0.26;
      }
    },
    setHitFlash: ctx.setHitFlash,
    setPhase() {},
    getWeaponTipWorldPos(v) {
      const out = v || new THREE.Vector3();
      root.updateMatrixWorld(true);
      return snoutTip.getWorldPosition(out);
    },
    getWeaponBaseWorldPos(v) {
      const out = v || new THREE.Vector3();
      root.updateMatrixWorld(true);
      return body.getWorldPosition(out);
    },
    dispose: ctx.dispose,
  };
}

// Enemy 5: Shrine Guardian (Floating stone-and-moss sentinel)
function createShrineGuardianEnemy() {
  const ctx = createRigContext();
  const root = new THREE.Group();
  root.name = 'shrineGuardian';

  const stoneMat = ctx.stdMat({ color: 0x6e7370, roughness: 0.92, metalness: 0.08 });
  const mossMat = ctx.stdMat({ color: 0x3b633c, roughness: 0.95, metalness: 0.0 });
  const runeMat = ctx.stdMat({
    color: 0x55ffaa,
    emissive: 0x22dd77,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  }, false);

  const core = new THREE.Group();
  core.position.set(0, 1.15, 0);
  root.add(core);
  core.add(ctx.makeMesh(new THREE.OctahedronGeometry(0.42, 0), stoneMat, { scale: [0.95, 1.45, 0.85] }));
  core.add(ctx.makeMesh(new THREE.BoxGeometry(0.48, 0.14, 0.44), mossMat, { pos: [0, 0.32, 0] }));
  // Glowing jade rune-eyes
  for (const sx of [-1, 1]) {
    core.add(ctx.makeMesh(new THREE.BoxGeometry(0.1, 0.045, 0.04), runeMat, {
      pos: [sx * 0.12, 0.14, 0.33],
      castShadow: false,
    }));
  }

  const ring = ctx.makeMesh(new THREE.TorusGeometry(0.68, 0.06, 6, 16), stoneMat);
  core.add(ring);

  const leftFist = new THREE.Group();
  leftFist.position.set(-0.68, -0.08, 0.18);
  leftFist.add(ctx.makeMesh(new THREE.BoxGeometry(0.24, 0.3, 0.26), stoneMat));
  core.add(leftFist);

  const rightFist = new THREE.Group();
  rightFist.position.set(0.68, -0.08, 0.18);
  rightFist.add(ctx.makeMesh(new THREE.BoxGeometry(0.24, 0.3, 0.26), stoneMat));
  core.add(rightFist);

  let stateTime = 0;
  let curState = 'idle';

  return {
    group: root,
    updateAnimation(state = 'idle', rawDt = 0.016, time = 0) {
      const dt = clamp(rawDt || 0.016, 0.001, 0.05);
      if (state !== curState) { curState = state; stateTime = 0; } else { stateTime += dt; }

      ring.rotation.y += dt * 1.1;
      ring.rotation.x = Math.sin(time * 1.3) * 0.35;

      if (state === 'attack' || state === 'attack1') {
        const p = clamp(stateTime / 0.55, 0, 1);
        const punch = Math.sin(p * Math.PI);
        rightFist.position.z = damp(rightFist.position.z, 0.18 + punch * 0.95, 22, dt);
        core.rotation.y = damp(core.rotation.y, punch * 0.4, 16, dt);
      } else if (state === 'death') {
        core.position.y = damp(core.position.y, 0.35, 6, dt);
        core.rotation.x = damp(core.rotation.x, 1.3, 6, dt);
      } else {
        core.position.y = damp(core.position.y, 1.15 + Math.sin(time * 2.2) * 0.12, 10, dt);
        rightFist.position.z = damp(rightFist.position.z, 0.18 + Math.sin(time * 2.5) * 0.06, 10, dt);
        leftFist.position.y = -0.08 + Math.cos(time * 2.5) * 0.07;
        core.rotation.y = damp(core.rotation.y, 0, 10, dt);
      }
    },
    setHitFlash: ctx.setHitFlash,
    setPhase() {},
    getWeaponTipWorldPos(v) {
      const out = v || new THREE.Vector3();
      root.updateMatrixWorld(true);
      return rightFist.getWorldPosition(out);
    },
    getWeaponBaseWorldPos(v) {
      const out = v || new THREE.Vector3();
      root.updateMatrixWorld(true);
      return core.getWorldPosition(out);
    },
    dispose: ctx.dispose,
  };
}

// Enemy 8: Veil Shadow (Floating wraith with spectral claws)
function createVeilShadowEnemy() {
  const ctx = createRigContext();
  const root = new THREE.Group();
  root.name = 'veilShadow';

  const wraithMat = ctx.stdMat({
    color: 0x160f24,
    emissive: 0x3a1466,
    emissiveIntensity: 0.65,
    transparent: true,
    opacity: 0.86,
    roughness: 0.7,
    side: THREE.DoubleSide,
  });
  const clawMat = ctx.stdMat({
    color: 0xcc66ff,
    emissive: 0x9922ff,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  }, false);

  const body = new THREE.Group();
  body.position.set(0, 1.18, 0);
  root.add(body);
  body.add(ctx.makeMesh(new THREE.ConeGeometry(0.36, 1.15, 10, 1, true), wraithMat, {
    pos: [0, -0.35, 0],
    castShadow: false,
  }));
  body.add(ctx.makeMesh(new THREE.SphereGeometry(0.18, 10, 8), wraithMat, { pos: [0, 0.32, 0] }));
  for (const sx of [-1, 1]) {
    body.add(ctx.makeMesh(new THREE.BoxGeometry(0.048, 0.014, 0.02), clawMat, {
      pos: [sx * 0.055, 0.34, 0.165],
      castShadow: false,
    }));
  }

  const arms = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.28, 0.18, 0.05);
    arm.add(ctx.makeMesh(new THREE.CylinderGeometry(0.05, 0.03, 0.55, 6), wraithMat, {
      pos: [0, -0.26, 0.06],
      rot: [0.35, 0, 0],
    }));
    for (let c = -1; c <= 1; c++) {
      arm.add(ctx.makeMesh(new THREE.ConeGeometry(0.018, 0.24, 4), clawMat, {
        pos: [c * 0.032, -0.58, 0.18],
        rot: [Math.PI * 0.82, 0, 0],
        castShadow: false,
      }));
    }
    body.add(arm);
    arms.push(arm);
  }

  const clawTip = new THREE.Object3D();
  clawTip.position.set(0, -0.68, 0.24);
  arms[1].add(clawTip);

  let curState = 'idle';
  let stateTime = 0;

  return {
    group: root,
    updateAnimation(state = 'idle', rawDt = 0.016, time = 0) {
      const dt = clamp(rawDt || 0.016, 0.001, 0.05);
      if (state !== curState) { curState = state; stateTime = 0; } else { stateTime += dt; }

      if (state === 'attack' || state === 'attack1') {
        const p = clamp(stateTime / 0.48, 0, 1);
        const sw = smoothstep(0.15, 0.72, p);
        arms[1].rotation.x = damp(arms[1].rotation.x, lerp(-1.6, 0.9, sw), 22, dt);
        arms[0].rotation.x = damp(arms[0].rotation.x, lerp(-1.2, 0.7, sw), 20, dt);
        body.rotation.x = damp(body.rotation.x, 0.28, 14, dt);
      } else if (state === 'death') {
        body.position.y = damp(body.position.y, 0.25, 6, dt);
        body.scale.y = damp(body.scale.y, 0.15, 6, dt);
      } else {
        body.position.y = damp(body.position.y, 1.18 + Math.sin(time * 2.6) * 0.12, 10, dt);
        body.rotation.x = damp(body.rotation.x, state === 'walk' || state === 'run' ? 0.22 : 0, 10, dt);
        arms[0].rotation.x = damp(arms[0].rotation.x, -0.35 + Math.sin(time * 2.2) * 0.14, 10, dt);
        arms[1].rotation.x = damp(arms[1].rotation.x, -0.35 + Math.cos(time * 2.2) * 0.14, 10, dt);
      }
    },
    setHitFlash: ctx.setHitFlash,
    setPhase() {},
    getWeaponTipWorldPos(v) {
      const out = v || new THREE.Vector3();
      root.updateMatrixWorld(true);
      return clawTip.getWorldPosition(out);
    },
    getWeaponBaseWorldPos(v) {
      const out = v || new THREE.Vector3();
      root.updateMatrixWorld(true);
      return arms[1].getWorldPosition(out);
    },
    dispose: ctx.dispose,
  };
}

export function createEnemyRig(enemyKind = 0) {
  const kind = clamp(Math.floor(Number(enemyKind) || 0), 0, 9);

  if (kind === 4) return createSpiritFoxEnemy();
  if (kind === 5) return createShrineGuardianEnemy();
  if (kind === 8) return createVeilShadowEnemy();

  const ctx = createRigContext();

  switch (kind) {
    case 0: {
      // 0: Fallen Samurai (rusted katana & cracked kabuto)
      const skel = createHumanoidSkeleton(0.98);
      const rusted = ctx.stdMat({ color: 0x45352d, metalness: 0.55, roughness: 0.72 });
      const cloth = ctx.stdMat({ color: 0x252326, roughness: 0.92 });
      const eye = ctx.basicMat({ color: 0xff5522 });
      buildBasicHumanoidBody(ctx, skel, { armor: rusted, cloth, eyeMat: eye }, 0.98);
      // Cracked crooked kabuto
      skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.125, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), rusted, {
        pos: [0, 0.11, 0],
        rot: [0.06, 0, 0.14],
      }));
      const katana = createKatana(ctx, {
        bladeLength: 0.95,
        bladeColor: 0x54453d,
        edgeColor: 0x8a7d72,
        edgeEmissive: 0x000000,
        edgeEmissiveIntensity: 0,
      });
      katana.group.rotation.set(Math.PI * 0.48, 0, 0);
      skel.rightHand.add(katana.group);
      return createHumanoidEnemyRig(ctx, skel, { weaponTip: katana.bladeTip, weaponBase: katana.bladeBase });
    }

    case 1: {
      // 1: Ash Archer (yumi longbow & quiver)
      const skel = createHumanoidSkeleton(0.95);
      const ashArmor = ctx.stdMat({ color: 0x4a4c52, metalness: 0.42, roughness: 0.65 });
      const cloth = ctx.stdMat({ color: 0x2c2b30, roughness: 0.9 });
      const wood = ctx.stdMat({ color: 0x5c3c24, roughness: 0.78 });
      const fletch = ctx.stdMat({ color: 0xd9d2c5, roughness: 0.85 });
      buildBasicHumanoidBody(ctx, skel, { armor: ashArmor, cloth }, 0.95);
      // Jingasa conical scout hat
      const hat = createKasaHat(ctx, 0.26, 0.1, ashArmor);
      hat.position.set(0, 0.15, 0);
      skel.head.add(hat);
      // Quiver with arrows on back
      skel.chest.add(ctx.makeMesh(new THREE.CylinderGeometry(0.055, 0.045, 0.38, 8), wood, {
        pos: [0.1, 0.12, -0.16],
        rot: [0.1, 0, -0.32],
      }));
      for (let i = 0; i < 3; i++) {
        skel.chest.add(ctx.makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 5), fletch, {
          pos: [0.14 + i * 0.018, 0.34, -0.16],
          rot: [0.1, 0, -0.32],
        }));
      }
      // Tall asymmetric Yumi longbow in left hand
      const bow = new THREE.Group();
      bow.add(ctx.makeMesh(new THREE.TorusGeometry(0.62, 0.016, 6, 16, Math.PI * 0.82), wood, {
        pos: [0, 0.05, -0.52],
        rot: [0, Math.PI * 0.5, -Math.PI * 0.41],
      }));
      const bowTip = new THREE.Object3D();
      bowTip.position.set(0, 0.55, 0.08);
      bow.add(bowTip);
      skel.leftHand.add(bow);
      return createHumanoidEnemyRig(ctx, skel, {
        weaponTip: bowTip,
        weaponBase: skel.leftHand,
        idlePose(pose) {
          pose.leftUpperArm = [-1.1, 0.25, 0.15];
          pose.leftForearm = [-0.2, 0, 0];
          pose.rightUpperArm = [-0.9, -0.3, -0.25];
          pose.rightForearm = [-1.2, 0, 0];
        },
        attackPose(pose, p) {
          pose.leftUpperArm = [-1.45, 0.25, 0.1];
          pose.leftForearm = [-0.08, 0, 0];
          pose.rightUpperArm = [-1.25, -0.35, -0.4];
          pose.rightForearm = [p < 0.65 ? -1.45 : -0.6, 0, 0];
        },
      });
    }

    case 2: {
      // 2: Shadow Assassin (twin kunai & dark shinobi hood)
      const skel = createHumanoidSkeleton(0.94);
      const shinobi = ctx.stdMat({ color: 0x16161d, roughness: 0.86, metalness: 0.1 });
      const crimson = ctx.stdMat({ color: 0x8a1520, roughness: 0.8 });
      const steel = ctx.stdMat({ color: 0xaab2c0, metalness: 0.9, roughness: 0.24 });
      const eye = ctx.basicMat({ color: 0xff3355 });
      buildBasicHumanoidBody(ctx, skel, { armor: shinobi, cloth: shinobi, eyeMat: eye }, 0.94);
      skel.chest.add(ctx.makeMesh(new THREE.TorusGeometry(0.11, 0.025, 6, 12), crimson, {
        pos: [0, 0.2, 0],
        rot: [Math.PI * 0.5, 0, 0],
      }));
      let rightTip = null;
      for (const side of [-1, 1]) {
        const hand = side < 0 ? skel.leftHand : skel.rightHand;
        const kunai = new THREE.Group();
        kunai.add(ctx.makeMesh(new THREE.ConeGeometry(0.025, 0.26, 4), steel, {
          pos: [0, -0.15, 0.08],
          rot: [Math.PI * 0.65, 0, 0],
        }));
        hand.add(kunai);
        if (side === 1) {
          rightTip = new THREE.Object3D();
          rightTip.position.set(0, -0.24, 0.18);
          kunai.add(rightTip);
        }
      }
      return createHumanoidEnemyRig(ctx, skel, {
        weaponTip: rightTip,
        weaponBase: skel.rightHand,
        idlePose(pose) {
          pose.hipOffsetY = -0.14;
          pose.torso = [0.28, 0, 0];
          pose.leftThigh = [-0.4, 0, 0.1];
          pose.leftShin = [0.55, 0, 0];
          pose.rightThigh = [0.25, 0, -0.1];
          pose.rightShin = [0.4, 0, 0];
        },
      });
    }

    case 3: {
      // 3: Crimson Ronin (wide straw kasa & nodachi)
      const skel = createHumanoidSkeleton(1.02);
      const crimson = ctx.stdMat({ color: 0x8f1a1e, roughness: 0.8 });
      const dark = ctx.stdMat({ color: 0x1b1a1f, roughness: 0.88 });
      const straw = ctx.stdMat({ color: 0xc2a266, roughness: 0.92 });
      buildBasicHumanoidBody(ctx, skel, { armor: crimson, cloth: dark }, 1.02);
      const kasa = createKasaHat(ctx, 0.38, 0.13, straw);
      kasa.position.set(0, 0.15, 0);
      skel.head.add(kasa);
      const nodachi = createKatana(ctx, {
        bladeLength: 1.48,
        bladeWidth: 0.038,
        hiltLength: 0.34,
        bladeColor: 0x262932,
        edgeColor: 0xdce4ee,
        edgeEmissive: 0x000000,
        edgeEmissiveIntensity: 0,
      });
      nodachi.group.rotation.set(Math.PI * 0.48, 0, 0);
      skel.rightHand.add(nodachi.group);
      return createHumanoidEnemyRig(ctx, skel, { weaponTip: nodachi.bladeTip, weaponBase: nodachi.bladeBase });
    }

    case 6: {
      // 6: Armored Oni (hulking horned demon with cleaver)
      const s = 1.28;
      const skel = createHumanoidSkeleton(s, { shoulderX: 0.27 });
      const skin = ctx.stdMat({ color: 0x8c2420, roughness: 0.68 });
      const iron = ctx.stdMat({ color: 0x2a2c32, metalness: 0.8, roughness: 0.42 });
      const horn = ctx.stdMat({ color: 0xe6d8bc, roughness: 0.45 });
      const eye = ctx.basicMat({ color: 0xffcc22 });
      buildBasicHumanoidBody(ctx, skel, { armor: iron, cloth: skin, headMat: skin, eyeMat: eye }, s);
      for (const sx of [-1, 1]) {
        skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.038, 0.22, 6), horn, {
          pos: [sx * 0.085, 0.22, 0.04],
          rot: [0.2, 0, -sx * 0.35],
        }));
      }
      const cleaver = new THREE.Group();
      cleaver.add(ctx.makeMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 6), iron, { pos: [0, -0.1, 0] }));
      cleaver.add(ctx.makeMesh(new THREE.BoxGeometry(0.03, 0.88, 0.22), iron, { pos: [0, 0.48, 0.06] }));
      const tip = new THREE.Object3D();
      tip.position.set(0, 0.92, 0.06);
      cleaver.add(tip);
      cleaver.rotation.set(Math.PI * 0.48, 0, 0);
      skel.rightHand.add(cleaver);
      return createHumanoidEnemyRig(ctx, skel, { weaponTip: tip, weaponBase: skel.rightHand });
    }

    case 7: {
      // 7: Corrupted Monk (sohei robes & naginata)
      const skel = createHumanoidSkeleton(1.0);
      const robe = ctx.stdMat({ color: 0x5c4628, roughness: 0.9 });
      const cowl = ctx.stdMat({ color: 0xd4cec2, roughness: 0.86 });
      const bead = ctx.stdMat({ color: 0x3b2416, roughness: 0.72 });
      buildBasicHumanoidBody(ctx, skel, { armor: robe, cloth: robe, headMat: cowl }, 1.0);
      // Prayer beads around neck
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        skel.chest.add(ctx.makeMesh(new THREE.SphereGeometry(0.026, 6, 6), bead, {
          pos: [Math.sin(a) * 0.14, 0.2 - Math.cos(a) * 0.04, Math.cos(a) * 0.14],
        }));
      }
      const nag = createNaginata(ctx, { shaftLength: 1.55, bladeLength: 0.52 });
      nag.group.rotation.set(Math.PI * 0.46, 0, 0);
      skel.rightHand.add(nag.group);
      return createHumanoidEnemyRig(ctx, skel, { weaponTip: nag.bladeTip, weaponBase: nag.bladeBase });
    }

    case 9:
    default: {
      // 9: Karakuri Automaton (compact bronze clockwork soldier)
      const skel = createHumanoidSkeleton(1.04);
      const bronze = ctx.stdMat({ color: 0x997442, metalness: 0.82, roughness: 0.34 });
      const iron = ctx.stdMat({ color: 0x32343a, metalness: 0.85, roughness: 0.4 });
      const lens = ctx.stdMat({ color: 0xffaa22, emissive: 0xff8800, emissiveIntensity: 2.0 }, false);
      buildBasicHumanoidBody(ctx, skel, { armor: bronze, cloth: iron, headMat: bronze }, 1.04);
      skel.head.add(ctx.makeMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.04, 10), lens, {
        pos: [0, 0.1, 0.11],
        rot: [Math.PI * 0.5, 0, 0],
        castShadow: false,
      }));
      const backGear = createGearMesh(ctx, 0.18, 8, 0.04, bronze, iron);
      backGear.position.set(0, 0.12, -0.15);
      skel.chest.add(backGear);
      // Forearm blade
      const blade = ctx.makeMesh(new THREE.BoxGeometry(0.022, 0.56, 0.075), iron, { pos: [0, -0.32, 0.05] });
      skel.rightHand.add(blade);
      const tip = new THREE.Object3D();
      tip.position.set(0, -0.6, 0.05);
      skel.rightHand.add(tip);
      return createHumanoidEnemyRig(ctx, skel, {
        weaponTip: tip,
        weaponBase: skel.rightHand,
        onUpdate({ dt }) {
          backGear.rotation.z += dt * 2.4;
        },
      });
    }
  }
}

// ============================================================================
// 4. FIVE DISTINCT 3D NPCS (createNpcRig(npcId))
// ============================================================================

export function createNpcRig(npcId = 0) {
  const id = clamp(Math.floor(Number(npcId) || 0), 0, 4);
  const ctx = createRigContext();
  const scaleMap = [0.91, 0.99, 0.9, 0.93, 0.96];
  const s = scaleMap[id];
  const skel = createHumanoidSkeleton(s);

  const skinMat = ctx.stdMat({ color: 0xe2c4a8, roughness: 0.72, metalness: 0.02 });
  const hairMat = ctx.stdMat({ color: 0x19181d, roughness: 0.82 });

  let lanternPivot = null;
  let lanternObj = null;
  let bannerMesh = null;
  let staffTip = null;

  if (id === 0) {
    // 0: Hotaru — Gentle kimono, blindfold ribbon, softly swaying cold-blue glowing paper lantern
    const kimono = ctx.stdMat({ color: 0x3f476b, roughness: 0.8 });
    const obi = ctx.stdMat({ color: 0xd9c8b4, roughness: 0.75 });
    const ribbon = ctx.stdMat({ color: 0xeef4fa, roughness: 0.7 });
    buildBasicHumanoidBody(ctx, skel, { armor: kimono, cloth: kimono, headMat: skinMat }, s);
    skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.15, 0.25, 0.78, 12), kimono, { pos: [0, -0.38, 0] }));
    skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.165, 0.17, 0.14, 12), obi, { pos: [0, 0.04, 0] }));
    // Hair + blindfold ribbon
    skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.115, 10, 8), hairMat, { pos: [0, 0.11, -0.02] }));
    skel.head.add(ctx.makeMesh(new THREE.CylinderGeometry(0.106, 0.106, 0.038, 12), ribbon, { pos: [0, 0.1, 0.006] }));
    // Cold-blue lantern held in right hand
    const pole = ctx.makeMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 6), ctx.stdMat({ color: 0x4a3520, roughness: 0.8 }), {
      pos: [0, -0.02, 0.18],
      rot: [Math.PI * 0.5, 0, 0],
    });
    skel.rightHand.add(pole);
    lanternPivot = new THREE.Group();
    lanternPivot.position.set(0, -0.04, 0.34);
    lanternObj = createPaperLantern(ctx, 0x66ccff, 1.8, 0.95);
    lanternObj.group.position.set(0, -0.18, 0);
    lanternPivot.add(lanternObj.group);
    skel.rightHand.add(lanternPivot);
    staffTip = lanternObj.group;
  } else if (id === 1) {
    // 1: Tadashi — Weathered samurai in Iron Crane haori with banner pole
    const haori = ctx.stdMat({ color: 0x3b4d5e, roughness: 0.82 });
    const armor = ctx.stdMat({ color: 0x2c3038, metalness: 0.65, roughness: 0.45 });
    const silver = ctx.stdMat({ color: 0xcbd4de, roughness: 0.5 });
    buildBasicHumanoidBody(ctx, skel, { armor: haori, cloth: armor, headMat: skinMat }, s);
    skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.114, 10, 8), silver, { pos: [0, 0.115, -0.02] }));
    // Tall Iron Crane banner pole
    const pole = new THREE.Group();
    pole.add(ctx.makeMesh(new THREE.CylinderGeometry(0.018, 0.02, 2.35, 8), armor, { pos: [0, 0.65, 0] }));
    pole.add(ctx.makeMesh(new THREE.BoxGeometry(0.5, 0.02, 0.02), armor, { pos: [0.25, 1.78, 0] }));
    bannerMesh = ctx.makeMesh(new THREE.BoxGeometry(0.46, 0.92, 0.012), haori, { pos: [0.24, 1.32, 0] });
    bannerMesh.add(ctx.makeMesh(new THREE.CircleGeometry(0.12, 12), silver, { pos: [0, 0.05, 0.008] }));
    pole.add(bannerMesh);
    skel.rightHand.add(pole);
    staffTip = bannerMesh;
  } else if (id === 2) {
    // 2: Miko Ren — Classic white chihaya & vermilion hakama with ritual bell staff
    const white = ctx.stdMat({ color: 0xf6f3ee, roughness: 0.78 });
    const vermilion = ctx.stdMat({ color: 0xc92a2a, roughness: 0.8 });
    const gold = ctx.stdMat({ color: 0xe6be4c, metalness: 0.9, roughness: 0.25 });
    buildBasicHumanoidBody(ctx, skel, { armor: white, cloth: vermilion, headMat: skinMat }, s);
    skel.hips.add(ctx.makeMesh(new THREE.CylinderGeometry(0.15, 0.27, 0.78, 12), vermilion, { pos: [0, -0.38, 0] }));
    skel.head.add(ctx.makeMesh(new THREE.SphereGeometry(0.112, 10, 8), hairMat, { pos: [0, 0.11, -0.02] }));
    skel.head.add(ctx.makeMesh(new THREE.BoxGeometry(0.14, 0.04, 0.04), vermilion, { pos: [0, 0.12, -0.11] }));
    // Ritual bell staff (kagura suzu)
    const staff = new THREE.Group();
    staff.add(ctx.makeMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), gold, { pos: [0, 0.1, 0] }));
    for (let tier = 0; tier < 3; tier++) {
      const n = 5 - tier;
      const r = 0.055 - tier * 0.012;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        staff.add(ctx.makeMesh(new THREE.SphereGeometry(0.016, 6, 6), gold, {
          pos: [Math.cos(a) * r, 0.24 + tier * 0.05, Math.sin(a) * r],
        }));
      }
    }
    skel.rightHand.add(staff);
    staffTip = staff;
  } else if (id === 3) {
    // 3: Mountain Hermit — Fur-lined alpine cloak & wooden staff
    const cloak = ctx.stdMat({ color: 0x4c4338, roughness: 0.94 });
    const fur = ctx.stdMat({ color: 0xbcb4a6, roughness: 0.96 });
    const wood = ctx.stdMat({ color: 0x543822, roughness: 0.9 });
    buildBasicHumanoidBody(ctx, skel, { armor: cloak, cloth: cloak, headMat: skinMat }, s);
    skel.chest.add(ctx.makeMesh(new THREE.TorusGeometry(0.17, 0.055, 8, 14), fur, {
      pos: [0, 0.21, 0],
      rot: [Math.PI * 0.5, 0, 0],
    }));
    // Long white beard
    skel.head.add(ctx.makeMesh(new THREE.ConeGeometry(0.065, 0.22, 6), fur, {
      pos: [0, -0.02, 0.08],
      rot: [Math.PI, 0, 0],
    }));
    const staff = ctx.makeMesh(new THREE.CylinderGeometry(0.02, 0.024, 1.75, 7), wood, { pos: [0, 0.22, 0.04] });
    skel.rightHand.add(staff);
    staffTip = staff;
  } else {
    // 4: Lantern Courier — Traveler's cloak with glowing warm-amber pole lantern
    const cloak = ctx.stdMat({ color: 0x4a523c, roughness: 0.88 });
    const straw = ctx.stdMat({ color: 0xc4a262, roughness: 0.92 });
    const wood = ctx.stdMat({ color: 0x5c3e24, roughness: 0.85 });
    buildBasicHumanoidBody(ctx, skel, { armor: cloak, cloth: cloak, headMat: skinMat }, s);
    const hat = createKasaHat(ctx, 0.34, 0.13, straw);
    hat.position.set(0, 0.15, 0);
    skel.head.add(hat);
    // Shoulder pole + warm-amber lantern
    skel.rightHand.add(ctx.makeMesh(new THREE.CylinderGeometry(0.015, 0.015, 1.55, 6), wood, {
      pos: [0, 0.35, 0.15],
      rot: [0.32, 0, 0],
    }));
    lanternPivot = new THREE.Group();
    lanternPivot.position.set(0, 1.02, 0.39);
    lanternObj = createPaperLantern(ctx, 0xffaa44, 1.9, 1.0);
    lanternObj.group.position.set(0, -0.2, 0);
    lanternPivot.add(lanternObj.group);
    skel.rightHand.add(lanternPivot);
    staffTip = lanternObj.group;
  }

  let walkPhase = 0;

  return {
    group: skel.root,
    skeleton: skel,
    updateAnimation(state = 'idle', rawDt = 0.016, time = 0, extra = 0) {
      const dt = clamp(rawDt || 0.016, 0.001, 0.05);
      const spd = typeof extra === 'number' ? extra : (extra?.moveSpeed ?? 0);
      const pose = {};
      const breath = Math.sin(time * 1.8);

      if (state === 'walk') {
        walkPhase += dt * clamp((spd > 0.1 ? spd : 1.8) * 1.8, 2.0, 6.0);
        addGaitToPose(pose, walkPhase, 0.55, 0.06);
      } else if (state === 'talk' || state === 'interact') {
        pose.hipOffsetY = breath * 0.01;
        pose.head = [Math.sin(time * 3.5) * 0.06, Math.sin(time * 1.4) * 0.12, 0];
        pose.leftUpperArm = [-0.45 + Math.sin(time * 2.8) * 0.12, 0.15, 0.22];
        pose.leftForearm = [-0.85, 0, 0];
        pose.rightUpperArm = id === 0 || id === 4 ? [-0.65, 0, -0.15] : [-0.35, 0, -0.15];
        pose.rightForearm = [-0.65, 0, 0];
      } else if (state === 'bow') {
        pose.torso = [0.42, 0, 0];
        pose.head = [0.25, 0, 0];
      } else {
        pose.hipOffsetY = breath * 0.01;
        pose.torso = [id === 3 ? 0.16 : 0.02 + breath * 0.015, 0, 0];
        pose.head = [breath * 0.02, Math.sin(time * 0.55 + id) * 0.09, 0];
        pose.leftUpperArm = [0.1, 0, 0.14];
        pose.leftForearm = [-0.35, 0, 0];
        pose.rightUpperArm = id === 0 ? [-0.62, 0, -0.12] : [-0.32, 0, -0.15];
        pose.rightForearm = id === 0 ? [-0.55, 0, 0] : [-0.48, 0, 0];
      }

      blendSkeletonPose(skel, pose, 10, dt);

      if (lanternPivot) {
        lanternPivot.rotation.z = Math.sin(time * 2.1 + id) * 0.12;
        lanternPivot.rotation.x = Math.cos(time * 1.7 + id) * 0.08;
        if (lanternObj) {
          lanternObj.light.intensity = 1.65 + Math.sin(time * 6.5) * 0.18;
        }
      }
      if (bannerMesh) {
        bannerMesh.rotation.y = Math.sin(time * 2.4) * 0.16;
      }
    },
    setHitFlash: ctx.setHitFlash,
    setPhase() {},
    getWeaponTipWorldPos(v) {
      const out = v || new THREE.Vector3();
      skel.root.updateMatrixWorld(true);
      return (staffTip || skel.rightHand).getWorldPosition(out);
    },
    getWeaponBaseWorldPos(v) {
      const out = v || new THREE.Vector3();
      skel.root.updateMatrixWorld(true);
      return skel.rightHand.getWorldPosition(out);
    },
    dispose: ctx.dispose,
  };
}
