import * as THREE from 'three';

/**
 * Deterministic PRNG (Mulberry32) so procedural textures look identical
 * across sessions and devices without external assets.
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

/**
 * Tileable 2D value noise helper for seamless organic surface variation.
 */
function makeTileNoise(seed, gridSize = 16) {
  const rand = mulberry32(seed);
  const grid = new Float32Array(gridSize * gridSize);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();

  return function sample(u, v) {
    const x = ((u % 1) + 1) % 1 * gridSize;
    const y = ((v % 1) + 1) % 1 * gridSize;
    const x0 = Math.floor(x) % gridSize;
    const y0 = Math.floor(y) % gridSize;
    const x1 = (x0 + 1) % gridSize;
    const y1 = (y0 + 1) % gridSize;
    const fx = x - Math.floor(x);
    const fy = y - Math.floor(y);
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const n00 = grid[y0 * gridSize + x0];
    const n10 = grid[y0 * gridSize + x1];
    const n01 = grid[y1 * gridSize + x0];
    const n11 = grid[y1 * gridSize + x1];
    const nx0 = n00 + (n10 - n00) * sx;
    const nx1 = n01 + (n11 - n01) * sx;
    return nx0 + (nx1 - nx0) * sy;
  };
}

function makeCanvas(size) {
  if (typeof document !== 'undefined' && document.createElement) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    return canvas;
  }
  // Safe fallback for headless/SSR syntax checks
  return { width: size, height: size, getContext: () => null };
}

function finalizeTexture(canvas, aniso, isLinear = false, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = aniso;
  tex.colorSpace = isLinear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawWood(size, opts) {
  const {
    seed,
    baseColor,
    grainDark,
    grainLight,
    plankCount = 4,
    lacquer = false,
    soot = false,
  } = opts;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(seed);
  const noise = makeTileNoise(seed + 17, 16);

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  // Fine organic wood grain fibers
  const fiberCount = Math.floor(size * 1.4);
  for (let i = 0; i < fiberCount; i++) {
    const yBase = rand() * size;
    const thickness = 0.6 + rand() * 1.8;
    const isLight = rand() > 0.55;
    ctx.strokeStyle = isLight ? grainLight : grainDark;
    ctx.globalAlpha = lacquer ? 0.14 + rand() * 0.12 : 0.18 + rand() * 0.25;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    const amp = 1.5 + rand() * 5.0;
    const freq = 1 + Math.floor(rand() * 3);
    const phase = rand() * Math.PI * 2;
    for (let x = 0; x <= size; x += Math.max(4, size / 32)) {
      const u = x / size;
      const n = noise(u * 2, yBase / size) * 4;
      const y = yBase + Math.sin(u * Math.PI * 2 * freq + phase) * amp + n;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Wood knots
  const knotCount = lacquer ? 1 : 3;
  for (let k = 0; k < knotCount; k++) {
    const kx = (0.15 + rand() * 0.7) * size;
    const ky = (0.15 + rand() * 0.7) * size;
    const rx = size * (0.03 + rand() * 0.04);
    const ry = rx * 0.45;
    ctx.globalAlpha = lacquer ? 0.15 : 0.32;
    ctx.fillStyle = grainDark;
    ctx.beginPath();
    ctx.ellipse(kx, ky, rx, ry, (rand() - 0.5) * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = grainLight;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(kx, ky, rx * 1.35, ry * 1.35, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Plank seams
  if (plankCount > 0) {
    ctx.globalAlpha = lacquer ? 0.22 : 0.45;
    const step = size / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const y = Math.floor(p * step);
      ctx.fillStyle = '#0e0a08';
      ctx.fillRect(0, y, size, Math.max(1, size / 180));
      ctx.fillStyle = grainLight;
      ctx.globalAlpha = 0.12;
      ctx.fillRect(0, y + Math.max(1, size / 180), size, Math.max(1, size / 220));
      ctx.globalAlpha = lacquer ? 0.22 : 0.45;
    }
  }

  // Charred soot or lacquer specular sheen
  if (soot) {
    for (let s = 0; s < 18; s++) {
      const sx = rand() * size;
      const sy = rand() * size;
      const sr = size * (0.08 + rand() * 0.18);
      const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
      grad.addColorStop(0, 'rgba(6, 5, 8, 0.45)');
      grad.addColorStop(1, 'rgba(6, 5, 8, 0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
    }
  } else if (lacquer) {
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, 'rgba(255, 195, 165, 0.10)');
    grad.addColorStop(0.5, 'rgba(120, 12, 8, 0.08)');
    grad.addColorStop(1, 'rgba(255, 210, 180, 0.12)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  ctx.globalAlpha = 1;
  return canvas;
}

function drawStone(size, isBump = false) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(404);
  ctx.fillStyle = isBump ? '#222222' : '#2a2b30';
  ctx.fillRect(0, 0, size, size);

  const rows = 4;
  const rowH = size / rows;
  const mortar = Math.max(2, Math.floor(size * 0.014));

  for (let r = 0; r < rows; r++) {
    const cols = 2 + (r % 2);
    const offset = (r % 2) * (size / (cols * 2));
    const colW = size / cols;
    for (let c = -1; c <= cols; c++) {
      const bx = c * colW + offset;
      const by = r * rowH;
      const shade = Math.floor((isBump ? 155 : 74) + (rand() - 0.5) * 34);
      const warm = Math.floor((rand() - 0.5) * 10);
      ctx.fillStyle = isBump
        ? `rgb(${shade},${shade},${shade})`
        : `rgb(${shade + warm},${shade + 2},${shade + 6})`;
      ctx.fillRect(bx + mortar, by + mortar, colW - mortar * 2, rowH - mortar * 2);

      // Bevel highlight on top/left
      ctx.fillStyle = isBump ? 'rgba(235,235,235,0.28)' : 'rgba(180,185,195,0.14)';
      ctx.fillRect(bx + mortar, by + mortar, colW - mortar * 2, Math.max(1, mortar));
      ctx.fillStyle = isBump ? 'rgba(40,40,40,0.4)' : 'rgba(14,15,18,0.28)';
      ctx.fillRect(bx + mortar, by + rowH - mortar * 2, colW - mortar * 2, Math.max(1, mortar));
    }
  }

  // Surface pitting & micro-grain
  const specks = Math.floor(size * 3.5);
  for (let i = 0; i < specks; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.2;
    const dark = rand() > 0.45;
    if (isBump) {
      ctx.fillStyle = dark ? 'rgba(40,40,40,0.22)' : 'rgba(235,235,235,0.18)';
    } else {
      ctx.fillStyle = dark ? 'rgba(16,18,22,0.22)' : 'rgba(150,156,162,0.14)';
    }
    ctx.fillRect(x, y, r, r);
  }

  // Cracks
  ctx.strokeStyle = isBump ? 'rgba(15,15,15,0.75)' : 'rgba(15,16,20,0.55)';
  ctx.lineWidth = Math.max(1, size / 280);
  for (let k = 0; k < 10; k++) {
    let cx = rand() * size;
    let cy = rand() * size;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) {
      cx += (rand() - 0.5) * size * 0.14;
      cy += (rand() - 0.5) * size * 0.14;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  // Subtle moss patches on color map
  if (!isBump) {
    for (let m = 0; m < 16; m++) {
      const mx = rand() * size;
      const my = rand() * size;
      const mr = size * (0.03 + rand() * 0.06);
      const grad = ctx.createRadialGradient(mx, my, 0, mx, my, mr);
      grad.addColorStop(0, 'rgba(48, 72, 42, 0.34)');
      grad.addColorStop(1, 'rgba(48, 72, 42, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    }
  }

  return canvas;
}

function drawCobble(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(909);
  ctx.fillStyle = '#1f221d';
  ctx.fillRect(0, 0, size, size);

  const rows = 6;
  const cols = 6;
  const cellW = size / cols;
  const cellH = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = (c + 0.5 + (r % 2) * 0.35 + (rand() - 0.5) * 0.16) * cellW;
      const cy = (r + 0.5 + (rand() - 0.5) * 0.16) * cellH;
      const rx = cellW * (0.36 + rand() * 0.09);
      const ry = cellH * (0.34 + rand() * 0.09);
      const base = 72 + Math.floor(rand() * 44);
      const tint = Math.floor((rand() - 0.5) * 14);

      const drawStoneAt = (ox, oy) => {
        const grad = ctx.createRadialGradient(
          ox - rx * 0.25,
          oy - ry * 0.25,
          rx * 0.1,
          ox,
          oy,
          Math.max(rx, ry)
        );
        grad.addColorStop(0, `rgb(${base + 24 + tint},${base + 22},${base + 20 - tint})`);
        grad.addColorStop(0.75, `rgb(${base + tint},${base},${base - tint})`);
        grad.addColorStop(1, `rgb(${base - 24},${base - 24},${base - 22})`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(ox, oy, rx, ry, (rand() - 0.5) * 0.4, 0, Math.PI * 2);
        ctx.fill();
      };

      // Wrap-around draw for seamless tiling
      drawStoneAt(cx, cy);
      if (cx + rx > size) drawStoneAt(cx - size, cy);
      if (cx - rx < 0) drawStoneAt(cx + size, cy);
      if (cy + ry > size) drawStoneAt(cx, cy - size);
      if (cy - ry < 0) drawStoneAt(cx, cy + size);
    }
  }

  // Moss flecks in crevices
  for (let i = 0; i < size * 1.4; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(54, 84, 46, 0.24)' : 'rgba(20, 22, 24, 0.22)';
    ctx.fillRect(x, y, 2, 2);
  }
  return canvas;
}

function drawAshGround(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(1337);
  const noise = makeTileNoise(1338, 16);
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n1 = noise(u, v);
      const n2 = noise(u * 3, v * 3);
      const n3 = noise(u * 7, v * 7);
      const val = n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
      const c = Math.floor(34 + val * 44);
      const idx = (y * size + x) * 4;
      data[idx] = c + 4;
      data[idx + 1] = c + 2;
      data[idx + 2] = c + 3;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Pale ash drifts & occasional glowing ember flecks
  for (let i = 0; i < 24; i++) {
    const ax = rand() * size;
    const ay = rand() * size;
    const ar = size * (0.05 + rand() * 0.14);
    const grad = ctx.createRadialGradient(ax, ay, 0, ax, ay, ar);
    grad.addColorStop(0, 'rgba(135, 132, 136, 0.24)');
    grad.addColorStop(1, 'rgba(135, 132, 136, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(ax - ar, ay - ar, ar * 2, ar * 2);
  }

  for (let e = 0; e < Math.floor(size * 0.22); e++) {
    const ex = rand() * size;
    const ey = rand() * size;
    ctx.fillStyle = rand() > 0.4 ? 'rgba(255, 102, 34, 0.65)' : 'rgba(255, 180, 75, 0.55)';
    ctx.fillRect(ex, ey, 1.8, 1.8);
  }
  return canvas;
}

function drawSnow(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(2025);
  const noise = makeTileNoise(2026, 16);
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const drift = noise(u * 2, v * 1.2) * 0.65 + noise(u * 5, v * 5) * 0.35;
      const base = 216 + Math.floor(drift * 34);
      const idx = (y * size + x) * 4;
      data[idx] = Math.min(255, base - 4);
      data[idx + 1] = Math.min(255, base + 1);
      data[idx + 2] = Math.min(255, base + 10);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Subtle wind-carved snow ridges
  ctx.strokeStyle = 'rgba(168, 192, 224, 0.22)';
  ctx.lineWidth = Math.max(1, size / 90);
  for (let i = 0; i < 18; i++) {
    const y0 = rand() * size;
    ctx.beginPath();
    for (let x = 0; x <= size; x += size / 16) {
      const y = y0 + Math.sin((x / size) * Math.PI * 2 + i) * (size * 0.03);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Crystalline snow sparkles
  for (let s = 0; s < Math.floor(size * 1.1); s++) {
    const sx = rand() * size;
    const sy = rand() * size;
    ctx.fillStyle = rand() > 0.3 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(205, 235, 255, 0.85)';
    ctx.fillRect(sx, sy, 1.5, 1.5);
  }
  return canvas;
}

function drawBamboo(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(3141);
  // Neutral bright-tinted bamboo base so instance colors (crimson / emerald) multiply cleanly
  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#9aa88a');
  grad.addColorStop(0.25, '#cfd8be');
  grad.addColorStop(0.55, '#eef3e0');
  grad.addColorStop(0.85, '#b6c2a4');
  grad.addColorStop(1, '#9aa88a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine vertical striations
  for (let i = 0; i < size * 0.9; i++) {
    const x = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(40,52,32,0.16)';
    ctx.fillRect(x, 0, 1 + rand() * 1.5, size);
  }

  // Bamboo nodal rings (horizontal joints)
  const nodes = 4;
  for (let n = 0; n < nodes; n++) {
    const y = Math.floor((n + 0.5) * (size / nodes));
    const ringH = Math.max(3, Math.floor(size * 0.025));
    ctx.fillStyle = 'rgba(35, 42, 28, 0.65)';
    ctx.fillRect(0, y - ringH, size, ringH);
    ctx.fillStyle = 'rgba(245, 245, 225, 0.55)';
    ctx.fillRect(0, y, size, Math.max(2, Math.floor(ringH * 0.65)));
    ctx.fillStyle = 'rgba(30, 36, 24, 0.35)';
    ctx.fillRect(0, y + Math.floor(ringH * 0.65), size, Math.max(1, Math.floor(ringH * 0.45)));
  }

  return canvas;
}

function drawTatami(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(5505);
  ctx.fillStyle = '#c5b27a';
  ctx.fillRect(0, 0, size, size);

  // Woven rush straw horizontal lines
  const step = Math.max(2, Math.floor(size / 96));
  for (let y = 0; y < size; y += step) {
    const tone = (rand() - 0.5) * 18;
    ctx.fillStyle = `rgb(${Math.floor(194 + tone)}, ${Math.floor(176 + tone)}, ${Math.floor(120 + tone)})`;
    ctx.fillRect(0, y, size, step);
    ctx.fillStyle = 'rgba(92, 78, 42, 0.18)';
    ctx.fillRect(0, y, size, 1);
  }

  // Subtle vertical weave stitch
  ctx.fillStyle = 'rgba(110, 96, 52, 0.14)';
  for (let x = 0; x < size; x += Math.max(4, Math.floor(size / 32))) {
    ctx.fillRect(x, 0, 1, size);
  }

  // Dark brocade heri borders on top/bottom
  const border = Math.max(6, Math.floor(size * 0.065));
  ctx.fillStyle = '#1d222e';
  ctx.fillRect(0, 0, size, border);
  ctx.fillRect(0, size - border, size, border);

  // Gold diamond motif on heri border
  ctx.strokeStyle = 'rgba(196, 158, 72, 0.45)';
  ctx.lineWidth = 1;
  const dStep = Math.max(8, Math.floor(border * 0.9));
  for (let x = 0; x < size; x += dStep) {
    ctx.strokeRect(x + 2, 2, dStep - 4, border - 4);
    ctx.strokeRect(x + 2, size - border + 2, dStep - 4, border - 4);
  }
  return canvas;
}

function drawGoldFiligree(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(7777);
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#a87d28');
  grad.addColorStop(0.35, '#e8c258');
  grad.addColorStop(0.65, '#cfa037');
  grad.addColorStop(1, '#f4d576');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Brushed metallic grain
  for (let i = 0; i < size; i++) {
    const y = rand() * size;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,248,210,0.12)' : 'rgba(92,62,12,0.14)';
    ctx.fillRect(0, y, size, 1);
  }

  // Traditional Japanese seigaiha (wave-arc) gold filigree motif
  const r = size / 8;
  ctx.lineWidth = Math.max(1.2, size / 180);
  for (let row = -1; row <= 9; row++) {
    for (let col = -1; col <= 9; col++) {
      const cx = col * r + (row % 2) * (r * 0.5);
      const cy = row * (r * 0.5);
      for (let ring = 3; ring >= 1; ring--) {
        const rr = (r * 0.46) * (ring / 3);
        ctx.strokeStyle = ring === 3 ? 'rgba(96, 62, 10, 0.55)' : 'rgba(255, 240, 175, 0.55)';
        ctx.beginPath();
        ctx.arc(cx, cy, rr, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  // Ornate border frame
  const b = Math.max(4, size * 0.04);
  ctx.strokeStyle = 'rgba(84, 52, 8, 0.65)';
  ctx.lineWidth = b * 0.4;
  ctx.strokeRect(b, b, size - b * 2, size - b * 2);
  return canvas;
}

function drawWaterNormal(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const noise1 = makeTileNoise(8801, 16);
  const noise2 = makeTileNoise(8802, 32);
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const heightAt = (u, v) => {
    const w1 = Math.sin((u * 4 + v * 2) * Math.PI * 2) * 0.25;
    const w2 = Math.cos((u * 3 - v * 5) * Math.PI * 2) * 0.2;
    const n = noise1(u * 2, v * 2) * 0.35 + noise2(u * 4, v * 4) * 0.2;
    return w1 + w2 + n;
  };

  const eps = 1 / size;
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const hL = heightAt(u - eps, v);
      const hR = heightAt(u + eps, v);
      const hD = heightAt(u, v - eps);
      const hU = heightAt(u, v + eps);

      const dx = (hL - hR) * 2.2;
      const dy = (hD - hU) * 2.2;
      const dz = 1.0;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * size + x) * 4;
      data[idx] = Math.floor((dx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.floor((dy * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.floor((dz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

function drawObsidian(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(6661);
  const noise = makeTileNoise(6662, 16);
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n = noise(u * 2, v * 2) * 0.6 + noise(u * 6, v * 6) * 0.4;
      const idx = (y * size + x) * 4;
      data[idx] = Math.floor(12 + n * 24);
      data[idx + 1] = Math.floor(10 + n * 20);
      data[idx + 2] = Math.floor(20 + n * 38);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Sharp glassy fracture facets & faint violet/cyan veins
  for (let i = 0; i < 22; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.strokeStyle = rand() > 0.35 ? 'rgba(130, 95, 220, 0.32)' : 'rgba(85, 200, 255, 0.28)';
    ctx.lineWidth = 0.8 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (rand() - 0.5) * size * 0.25;
      y += (rand() - 0.5) * size * 0.25;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  return canvas;
}

function drawBloodGround(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(9911);
  const noise = makeTileNoise(9912, 16);
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n1 = noise(u * 2, v * 2);
      const n2 = noise(u * 5, v * 5);
      const mix = n1 * 0.65 + n2 * 0.35;
      const blood = Math.max(0, mix - 0.54) * 2.1;
      const idx = (y * size + x) * 4;
      data[idx] = Math.min(255, Math.floor(42 + mix * 28 + blood * 85));
      data[idx + 1] = Math.floor(26 + mix * 18);
      data[idx + 2] = Math.floor(24 + mix * 16);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Dried crimson stains & scorched craters
  for (let i = 0; i < 14; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = size * (0.04 + rand() * 0.11);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(92, 12, 16, 0.45)');
    grad.addColorStop(1, 'rgba(92, 12, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return canvas;
}

function drawPaperLantern(size) {
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const rand = mulberry32(1212);
  // Warm translucent washi gradient
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#f2b862');
  grad.addColorStop(0.5, '#fff0cc');
  grad.addColorStop(1, '#e8a24b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Mulberry paper fibers
  for (let i = 0; i < size * 1.1; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 4 + rand() * 14;
    const ang = rand() * Math.PI * 2;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,245,0.35)' : 'rgba(185,130,68,0.22)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Horizontal bamboo lantern ribs
  const ribs = 10;
  for (let r = 0; r < ribs; r++) {
    const y = Math.floor((r + 0.5) * (size / ribs));
    ctx.fillStyle = 'rgba(72, 34, 14, 0.45)';
    ctx.fillRect(0, y, size, Math.max(1.5, size / 140));
  }

  // Crimson decorative top/bottom bands & central seal circle
  const bandH = Math.floor(size * 0.08);
  ctx.fillStyle = 'rgba(162, 26, 20, 0.72)';
  ctx.fillRect(0, 0, size, bandH);
  ctx.fillRect(0, size - bandH, size, bandH);

  // Stylized circular kamon crest
  ctx.strokeStyle = 'rgba(130, 22, 16, 0.65)';
  ctx.lineWidth = Math.max(2, size / 64);
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, size * 0.16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, size * 0.08, 0, Math.PI * 2);
  ctx.stroke();

  return canvas;
}

/**
 * Generates the complete PBR procedural texture atlas for KAGETSURO 3D.
 * quality: 0 = 128px, 1 = 256px, 2 = 512px, 3 = 512px + high anisotropy.
 */
export function createProceduralTextures(quality = 2) {
  const q = Math.max(0, Math.min(3, Math.floor(quality)));
  const size = q === 0 ? 128 : q === 1 ? 256 : 512;
  const aniso = q === 0 ? 1 : q === 1 ? 2 : q === 2 ? 4 : 8;

  return {
    wood: finalizeTexture(
      drawWood(size, {
        seed: 101,
        baseColor: '#6d4c34',
        grainDark: '#472f1e',
        grainLight: '#8e6748',
        plankCount: 4,
      }),
      aniso
    ),
    woodDark: finalizeTexture(
      drawWood(size, {
        seed: 102,
        baseColor: '#2a201b',
        grainDark: '#120d0a',
        grainLight: '#46372e',
        plankCount: 4,
        soot: true,
      }),
      aniso
    ),
    vermilion: finalizeTexture(
      drawWood(size, {
        seed: 103,
        baseColor: '#b9261b',
        grainDark: '#7c140e',
        grainLight: '#df4634',
        plankCount: 2,
        lacquer: true,
      }),
      aniso
    ),
    stone: finalizeTexture(drawStone(size, false), aniso),
    stoneBump: finalizeTexture(drawStone(size, true), aniso, true),
    cobble: finalizeTexture(drawCobble(size), aniso),
    ashGround: finalizeTexture(drawAshGround(size), aniso),
    snow: finalizeTexture(drawSnow(size), aniso),
    bamboo: finalizeTexture(drawBamboo(size), aniso),
    tatami: finalizeTexture(drawTatami(size), aniso),
    goldFiligree: finalizeTexture(drawGoldFiligree(size), aniso),
    waterNormal: finalizeTexture(drawWaterNormal(size), aniso, true),
    obsidian: finalizeTexture(drawObsidian(size), aniso),
    bloodGround: finalizeTexture(drawBloodGround(size), aniso),
    paperLantern: finalizeTexture(drawPaperLantern(size), aniso),
  };
}

/**
 * Cleanly disposes all textures in a procedural texture map.
 */
export function disposeProceduralTextures(textures) {
  if (!textures) return;
  for (const key of Object.keys(textures)) {
    const tex = textures[key];
    if (tex && typeof tex.dispose === 'function') {
      tex.dispose();
    }
  }
}
