// Gera a textura de um asteroide num <canvas> (uma vez) e devolve-a como imagem (data URL).
// Relevo = cúpula + ruído fractal − crateras; iluminação calculada pela normal do relevo:
// luz fria de cima à esquerda e luz de brasa (a supernova) a contornar o lado de baixo à direita.

function rng(seed) {
  let s = seed * 9973 + 1;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function makeNoise(random) {
  const perm = Array.from({ length: 256 }, (_, i) => i).sort(() => random() - 0.5);
  const grad = perm.map(() => random());
  const hash = (x, y) => grad[(perm[(x & 255)] + y) & 255];
  const smooth = (t) => t * t * (3 - 2 * t);
  const value = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = smooth(x - xi);
    const yf = smooth(y - yi);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x, y, octaves = 4) => {
    let total = 0;
    let amp = 0.5;
    let freq = 1;
    for (let o = 0; o < octaves; o++) {
      total += value(x * freq, y * freq) * amp;
      freq *= 2.03;
      amp *= 0.5;
    }
    return total;
  };
}

const cache = new Map();

export function asteroidTexture(seed, size = 200) {
  const key = `${seed}-${size}`;
  if (cache.has(key)) return cache.get(key);

  const random = rng(seed);
  const noise = makeNoise(random);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  const data = image.data;
  const c = size / 2;
  const R = size * 0.42;

  // Contorno irregular: raio a variar com o ângulo (algumas harmónicas com fase aleatória).
  const harmonics = Array.from({ length: 5 }, (_, i) => ({ k: i + 2, a: (0.09 / (i + 1)) * (0.6 + random()), p: random() * Math.PI * 2 }));
  const radiusAt = (angle) => R * (0.86 + harmonics.reduce((sum, h) => sum + h.a * Math.sin(h.k * angle + h.p), 0));

  const craters = Array.from({ length: 4 + Math.floor(random() * 4) }, () => {
    const a = random() * Math.PI * 2;
    const d = random() * R * 0.6;
    return { x: c + Math.cos(a) * d, y: c + Math.sin(a) * d, r: R * (0.1 + random() * 0.2), depth: 0.12 + random() * 0.12 };
  });
  const tint = 0.85 + random() * 0.3; // pequenas diferenças de cor entre asteroides

  const height = (x, y) => {
    const dx = (x - c) / R;
    const dy = (y - c) / R;
    const d2 = Math.min(1, dx * dx + dy * dy);
    // Grandes ondulações + detalhe médio; o detalhe fino vem do grão na cor, não do relevo.
    let h = Math.sqrt(1 - d2) * 0.95 + noise(x / 46, y / 46, 3) * 0.42 + noise(x / 15, y / 15, 2) * 0.1;
    for (const cr of craters) {
      const dd = Math.hypot(x - cr.x, y - cr.y) / cr.r;
      if (dd < 1) h -= cr.depth * 1.15 * (1 - dd * dd) * (1 - dd * dd);
      else if (dd < 1.45) h += cr.depth * 0.32 * Math.sin(((dd - 1) / 0.45) * Math.PI);
    }
    return h;
  };

  // Luzes (vetores normalizados): principal fria de cima/esquerda, brasa por trás em baixo/direita.
  const L = [-0.55, -0.65, 0.52];
  const E = [0.62, 0.55, 0.36];
  const lenL = Math.hypot(...L);
  const lenE = Math.hypot(...E);

  // Mapa de relevo calculado uma vez; as normais saem das diferenças entre vizinhos.
  const H = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (Math.hypot(x - c, y - c) <= R * 1.25) H[y * size + x] = height(x, y);
    }
  }
  const at = (x, y) => H[Math.min(size - 1, Math.max(0, y)) * size + Math.min(size - 1, Math.max(0, x))];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - c;
      const dy = y - c;
      const dist = Math.hypot(dx, dy);
      const edge = radiusAt(Math.atan2(dy, dx));
      if (dist > edge + 1.5) continue;
      const alpha = Math.min(1, Math.max(0, edge + 0.5 - dist));

      const hx = at(x + 1, y) - at(x - 1, y);
      const hy = at(x, y + 1) - at(x, y - 1);
      let nx = -hx * 15;
      let ny = -hy * 15;
      // Junto ao contorno a normal inclina-se para fora (dá volume à silhueta).
      const rim = Math.pow(Math.min(1, dist / edge), 4);
      nx += (dx / (dist || 1)) * rim * 1.6;
      ny += (dy / (dist || 1)) * rim * 1.6;
      let nz = 1;
      const nl = Math.hypot(nx, ny, nz);
      nx /= nl;
      ny /= nl;
      nz /= nl;

      const diffuse = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / lenL);
      // A luz de brasa só toca a borda da silhueta (dentro da rocha criava anéis nas crateras).
      const edgeMask = Math.pow(Math.min(1, Math.max(0, (dist / edge - 0.62) / 0.38)), 1.6);
      const ember = Math.max(0, (nx * E[0] + ny * E[1] + nz * E[2]) / lenE) * edgeMask;
      const fresnel = Math.pow(1 - nz, 2.2);
      const grain = noise(x / 9, y / 9, 2);
      const patches = noise(x / 34 + 40, y / 34 + 40, 2);

      // Rocha castanho-acinzentada com manchas; terminador marcado (sombra quase preta),
      // realce suave no topo e luz de brasa forte a contornar o lado da supernova.
      const base = 0.5 + (grain - 0.5) * 0.35 + (patches - 0.5) * 0.45;
      let r = base * 150 * tint;
      let g = base * 124;
      let b = base * 116;
      const lit = Math.pow(diffuse, 1.25);
      const spec = Math.pow(Math.max(0, diffuse), 12) * 0.35;
      const light = 0.05 + lit * 1.45;
      r = r * light + 255 * spec + 255 * ember * fresnel * 2 + 70 * Math.pow(ember, 3);
      g = g * light + 240 * spec + 120 * ember * fresnel * 1.7 + 22 * Math.pow(ember, 3);
      b = b * light + 220 * spec + 40 * ember * fresnel * 1.2;

      const i = (y * size + x) * 4;
      data[i] = Math.min(255, r);
      data[i + 1] = Math.min(255, g);
      data[i + 2] = Math.min(255, b);
      data[i + 3] = alpha * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const url = canvas.toDataURL('image/png');
  cache.set(key, url);
  return url;
}
