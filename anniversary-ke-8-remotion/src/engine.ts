// Procedural renderer: 3D swept tubes and ribbons with a studio-lit metal shader,
// plus one persistent particle system that morphs through the whole film.
// Everything is a pure function of time t (in frames), so any frame can be rendered alone.

export const W = 1080;
export const H = 1920;
type V3 = [number, number, number];
const TAU = Math.PI * 2;

export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
export const easeIO = (k: number) => {
  k = clamp(k);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
};
const easeOut = (k: number) => 1 - Math.pow(1 - clamp(k), 3);
// Closed-form damped spring, 0 -> 1, x in seconds.
export const springAt = (x: number, freq = 2.2, damp = 0.62) => {
  if (x <= 0) return 0;
  const w = TAU * freq;
  const wd = w * Math.sqrt(1 - damp * damp);
  return 1 - Math.exp(-damp * w * x) * (Math.cos(wd * x) + ((damp * w) / wd) * Math.sin(wd * x));
};

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---------- colour ----------
type Stop = [number, number, number, number];
const GOLD: Stop[] = [[0, 18, 9, 4], [0.2, 84, 50, 20], [0.45, 182, 128, 62], [0.7, 232, 199, 136], [0.88, 255, 238, 205], [1, 255, 251, 243]];
const ROSE: Stop[] = [[0, 22, 8, 7], [0.2, 98, 44, 36], [0.45, 190, 112, 92], [0.7, 234, 176, 154], [0.88, 255, 228, 216], [1, 255, 249, 245]];
const lut = (stops: Stop[]) =>
  Array.from({ length: 256 }, (_, i) => {
    const x = i / 255;
    let j = 0;
    while (j < stops.length - 2 && x > stops[j + 1][0]) j++;
    const a = stops[j], b = stops[j + 1], k = (x - a[0]) / (b[0] - a[0]);
    return `rgb(${[1, 2, 3].map((c) => Math.round(lerp(a[c], b[c], k))).join(',')})`;
  });
const LUTS = { gold: lut(GOLD), rose: lut(ROSE) };
type Metal = keyof typeof LUTS;

// ---------- timeline (frames) ----------
export const S2 = 90, S3 = 210, S4 = 330, END = 450;

// ---------- shape curves, in world units with (0,0) at screen centre ----------
const EIGHT_Y = -190, RING_Y = -235, HEART_Y = -312;
const eight = (u: number): V3 => {
  const a = u * TAU, y = -Math.cos(a), up = ss(0.25, -0.25, y);
  return [
    lerp(232, 182, up) * (Math.sin(2 * a) - 0.13 * Math.sin(4 * a)) * -1,
    EIGHT_Y + 30 + y * lerp(400, 372, up),
    44 * Math.sin(a),
  ];
};
const heartRaw = (a: number): [number, number] => [
  16 * Math.pow(Math.sin(a), 3),
  -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)),
];
const HS = 23.5;
// Two calligraphic strokes that start crossed at the tip and meet at the notch.
const heartHalf = (side: 1 | -1) => (u: number): V3 => {
  const a = Math.PI * (1 - u);
  const [x, y] = heartRaw(a);
  return [side * x * HS, HEART_Y + y * HS, side * 16 * (1 - u)];
};
const RING_R = 262;
const ringRot = (side: 1 | -1, t: number) => ({
  rx: side * (0.78 + 0.1 * Math.sin(t * 0.03)) + 0.12,
  ry: 0.34 * Math.sin((t - S3) * 0.026 - 0.5),
  rz: side * 0.12 + 0.05 * Math.sin(t * 0.02),
});
const rot = (p: V3, r: { rx: number; ry: number; rz: number }): V3 => {
  let [x, y, z] = p;
  let c = Math.cos(r.rx), s = Math.sin(r.rx);
  [y, z] = [y * c - z * s, y * s + z * c];
  c = Math.cos(r.ry); s = Math.sin(r.ry);
  [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(r.rz); s = Math.sin(r.rz);
  return [x * c - y * s, x * s + y * c, z];
};
const ringOffset = (t: number) => lerp(380, 158, springAt((t - 208) / 30, 0.75, 0.72));

type Ribbon = { y: number; slope: number; amp: number; k: number; ph: number; z: number; w: number; metal: Metal; delay: number; tw: number; dim: number };
const RIBBONS: Ribbon[] = [
  { y: -700, slope: -0.16, amp: 120, k: 4.2, ph: 0.2, z: 60, w: 74, metal: 'gold', delay: 0, tw: 5.2, dim: 1 },
  { y: -600, slope: 0.2, amp: 90, k: 5.1, ph: 2.1, z: 230, w: 46, metal: 'rose', delay: 6, tw: 6.6, dim: 0.95 },
  { y: 690, slope: -0.2, amp: 120, k: 4.4, ph: 3.4, z: 40, w: 80, metal: 'gold', delay: 4, tw: 5.6, dim: 1 },
  { y: 600, slope: 0.17, amp: 80, k: 5.4, ph: 5.0, z: 230, w: 44, metal: 'rose', delay: 10, tw: 7, dim: 0.95 },
  { y: 20, slope: -0.75, amp: 210, k: 4.6, ph: 1.2, z: 820, w: 46, metal: 'gold', delay: 8, tw: 5, dim: 0.3 },
];
const ribbon = (r: Ribbon, u: number, t: number): V3 => {
  const x = lerp(-960, 960, u);
  return [
    x,
    r.y + r.slope * x + r.amp * Math.sin(u * r.k + r.ph + t * 0.035) + 26 * Math.sin(u * 11 - t * 0.06 + r.ph),
    r.z + 60 * Math.cos(u * r.k * 1.2 + r.ph - t * 0.03),
  ];
};

// ---------- camera ----------
const FOCAL = 1700;
const camera = (t: number) => {
  const pull = lerp(1.3, 1, easeOut((t - 318) / 125));
  const push = lerp(0.9, 1.05, ss(205, 330, t));
  let zoom = lerp(0.84, 1, easeOut(t / 62)) + 0.05 * ss(40, 96, t);
  zoom = lerp(zoom, 1 + 0.05 * ss(100, 205, t), ss(84, 108, t));
  zoom = lerp(zoom, push, ss(196, 222, t));
  zoom = lerp(zoom, pull, ss(314, 336, t));
  return { zoom, x: 12 * Math.sin(t * 0.021), y: 10 * Math.cos(t * 0.017), roll: 0.012 * Math.sin(t * 0.019) };
};
type Cam = ReturnType<typeof camera>;
const project = (p: V3, c: Cam): [number, number, number] => {
  const f = (FOCAL / Math.max(120, FOCAL + p[2])) * c.zoom;
  const x = p[0] + c.x, y = p[1] + c.y;
  const cr = Math.cos(c.roll), sr = Math.sin(c.roll);
  return [W / 2 + (x * cr - y * sr) * f, H / 2 + (x * sr + y * cr) * f, f];
};

// ---------- mesh ----------
type Quad = { z: number; p: number[]; c: string; a: number };
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const g = (x: number, m: number, s: number) => Math.exp(-((x - m) * (x - m)) / (s * s));

// Studio environment: broad key above, two strip softboxes, warm floor bounce, travelling sweep.
const shade = (n: V3, x: number, y: number, sweep: number) => {
  if (n[2] > 0) n = [-n[0], -n[1], -n[2]];
  const rx = -2 * n[2] * n[0];
  const h = 2 * n[2] * n[1];
  let v = 0.2 + 0.3 * ss(-0.3, 0.9, h) + 0.5 * g(h, 0.52, 0.2) + 0.26 * g(h, -0.45, 0.16) + 0.3 * g(rx, 0.62, 0.17) + 0.16 * g(rx, -0.7, 0.14);
  v *= 0.72 + 0.28 * -n[2];
  if (sweep > -2000) v += 0.75 * g(x + y * 0.45, sweep, 95);
  return clamp(v);
};

const sweepTube = (
  out: Quad[], cam: Cam, curve: (u: number) => V3, normalRef: V3 | null,
  o: { from: number; to: number; seg: number; sides: number; rn: (u: number, T: V3) => number; rb: (u: number, T: V3) => number; metal: Metal; sweep?: number; closed?: boolean },
) => {
  if (o.to - o.from < 0.002) return;
  const n = Math.max(3, Math.ceil(o.seg * (o.to - o.from)));
  const rows: { p: number[][]; n: V3[]; w: V3[] }[] = [];
  const ref: V3 = normalRef ?? [0, 0, 1];
  const e = 0.0012;
  for (let i = 0; i <= n; i++) {
    const u = lerp(o.from, o.to, i / n);
    const c = curve(u);
    const T = norm(sub(curve(o.closed ? u + e : Math.min(1, u + e)), curve(o.closed ? u - e : Math.max(0, u - e))));
    const N = norm(cross(ref, T));
    const B = cross(T, N);
    // Rounded, tapered tips whenever the stroke is partly drawn or open.
    const whole = o.closed && o.to - o.from > 0.999;
    const dEnd = Math.min(u - o.from, o.to - u);
    const cap = whole ? 1 : Math.sqrt(clamp(dEnd / 0.028));
    const rn = o.rn(u, T) * cap, rb = o.rb(u, T) * cap;
    const P: number[][] = [], NN: V3[] = [], WW: V3[] = [];
    for (let j = 0; j <= o.sides; j++) {
      const a = (j / o.sides) * TAU, ca = Math.cos(a), sa = Math.sin(a);
      const w: V3 = [0, 1, 2].map((k) => c[k] + N[k] * ca * rn + B[k] * sa * rb) as V3;
      NN.push(norm([0, 1, 2].map((k) => (N[k] * ca) / (rn || 1) + (B[k] * sa) / (rb || 1)) as V3));
      WW.push(w);
      P.push(project(w, cam));
    }
    rows.push({ p: P, n: NN, w: WW });
  }
  const L = LUTS[o.metal];
  for (let i = 0; i < n; i++) {
    const A = rows[i], D = rows[i + 1];
    for (let j = 0; j < o.sides; j++) {
      const a = A.p[j], b = A.p[j + 1], c = D.p[j + 1], d = D.p[j];
      const nn: V3 = norm([0, 1, 2].map((k) => A.n[j][k] + A.n[j + 1][k] + D.n[j][k] + D.n[j + 1][k]) as V3);
      if (nn[2] > 0.25) continue;
      const w = A.w[j];
      const v = shade(nn, w[0], w[1], o.sweep ?? -9999);
      out.push({ z: (w[2] + D.w[j + 1][2]) / 2, p: [a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1]], c: L[(v * 255) | 0], a: 1 });
    }
  }
};

const ribbonMesh = (out: Quad[], cam: Cam, r: Ribbon, t: number) => {
  const head = easeIO((t - 86 - r.delay) / 46), tail = easeIO((t - 188 - r.delay * 0.7) / 34);
  if (head - tail < 0.003) return;
  const seg = Math.ceil(150 * (head - tail)) + 2, across = 30, L = LUTS[r.metal];
  let prev: { p: number[][]; n: V3; w: V3; B: V3 } | null = null;
  for (let i = 0; i <= seg; i++) {
    const u = lerp(tail, head, i / seg);
    const c = ribbon(r, u, t);
    const T = norm(sub(ribbon(r, u + 0.003, t), ribbon(r, u - 0.003, t)));
    const N = norm(cross([0, 0, 1], T)), B = cross(T, N);
    const th = 0.75 * Math.sin(u * r.tw + r.ph + t * 0.045) + 0.25;
    const ct = Math.cos(th), st = Math.sin(th);
    const D = [0, 1, 2].map((k) => N[k] * ct + B[k] * st) as V3;
    const nrm = cross(T, D);
    const wd = r.w * Math.pow(clamp(Math.min(u - tail, head - u) / 0.16), 0.6);
    const P: number[][] = [];
    for (let j = 0; j <= across; j++) {
      const q = (j / across) * 2 - 1;
      P.push(project([c[0] + D[0] * q * wd, c[1] + D[1] * q * wd, c[2] + D[2] * q * wd], cam));
    }
    if (prev) {
      for (let j = 0; j < across; j++) {
        const q = ((j + 0.5) / across) * 2 - 1;
        const nn = norm([0, 1, 2].map((k) => nrm[k] + D[k] * q * 0.55) as V3);
        let v = shade(nn, c[0], c[1], lerp(-1500, 1500, (t * 0.011 + r.ph) % 1.4));
        v = (v * 0.74 + 0.16 * ss(0.86, 0.97, Math.abs(q))) * r.dim;
        const a = prev.p[j], b = prev.p[j + 1], cc = P[j + 1], d = P[j];
        out.push({ z: c[2], p: [a[0], a[1], b[0], b[1], cc[0], cc[1], d[0], d[1]], c: L[(clamp(v) * 255) | 0], a: 1 });
      }
    }
    prev = { p: P, n: nrm, w: c, B };
  }
};

const buildMesh = (t: number, cam: Cam): Quad[] => {
  const out: Quad[] = [];
  // Scene 1: the 8. At the end the camera flies through its lower loop.
  if (t < 106) {
    const fly = Math.pow(clamp((t - 78) / 24), 2.6) * 8 + 1;
    const py = EIGHT_Y + 230;
    const grow = lerp(0.94, 1, springAt((t - 30) / 30, 1.4, 0.5));
    const s = fly * grow;
    const yaw = 0.3 * Math.cos(t * 0.045) * (1 - ss(78, 98, t));
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const c8 = (u: number): V3 => {
      const [x, y, z] = eight(u);
      const X = x * cy + z * sy, Z = -x * sy + z * cy;
      return [X * s, py + (y - py) * s, Z * s];
    };
    const thick = (T: V3) => 13 + 25 * Math.pow(Math.abs(T[0] * 0.62 + T[1] * 0.78), 3);
    const draw = easeIO((t - 9) / 32);
    sweepTube(out, cam, c8, null, {
      from: 0.02, to: 0.02 + draw, seg: 330, sides: 30, closed: true, metal: 'gold',
      rn: (_, T) => thick(T) * s, rb: (_, T) => (10 + thick(T) * 0.62) * s,
      sweep: t < 74 ? lerp(-900, 900, easeIO((t - 36) / 34)) : undefined,
    });
  }
  if (t > 80 && t < 235) RIBBONS.forEach((r) => ribbonMesh(out, cam, r, t));
  // Scene 3: ring two draws itself through ring one, so they are truly linked.
  if (t > 198 && t < 350) {
    ([1, -1] as const).forEach((side, i) => {
      const r = ringRot(side, t), off = ringOffset(t);
      const curve = (u: number): V3 => {
        const a = u * TAU + (side > 0 ? Math.PI : 0) + t * 0.004;
        const p = rot([RING_R * Math.cos(a), RING_R * Math.sin(a), 0], r);
        return [p[0] - side * off, p[1] + RING_Y, p[2]];
      };
      const start = 197 + i * 9;
      sweepTube(out, cam, curve, rot([0, 0, 1], r), {
        from: easeIO((t - 318 - i * 4) / 24), to: easeIO((t - start) / 32), seg: 260, sides: 34, closed: true,
        metal: side > 0 ? 'gold' : 'rose', rn: () => 16, rb: () => 31,
        sweep: lerp(-800, 800, easeIO((t - 262 - i * 5) / 36)),
      });
    });
  }
  // Scene 4: heart.
  if (t > 334) {
    const beat = heartBeat(t);
    ([1, -1] as const).forEach((side) => {
      const h = heartHalf(side);
      sweepTube(out, cam, (u) => {
        const p = h(u);
        return [p[0] * beat, HEART_Y + (p[1] - HEART_Y) * beat, p[2]];
      }, null, {
        from: 0, to: easeIO((t - 336) / 34), seg: 190, sides: 28, metal: side > 0 ? 'rose' : 'gold',
        rn: (u) => 5 + 21 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.8)), 1.1), rb: (u) => 6 + 12 * Math.sin(Math.PI * u),
        sweep: lerp(-900, 1000, easeIO((t - 372) / 40)),
      });
    });
  }
  return out.sort((a, b) => b.z - a.z);
};
const heartBeat = (t: number) => {
  const k = (t - 366) / 42, p = k - Math.floor(k);
  return k < 0 ? 1 : 1 + 0.028 * (g(p, 0.12, 0.07) + 0.6 * g(p, 0.32, 0.08));
};

// ---------- particles ----------
const N = 1900;
type P = { a: number; b: number; c: number; d: number; e: number; n1: number; n2: number; n3: number; size: number; tw: number; hue: number; hx: number; hy: number; hz: number; rib: number };
// Even sampling of the heart's area (rejection against its outline), a little denser near the rim.
const OUTLINE = Array.from({ length: 160 }, (_, i) => heartRaw((i / 160) * TAU));
const inHeart = (x: number, y: number) => {
  let c = false;
  for (let i = 0, j = OUTLINE.length - 1; i < OUTLINE.length; j = i++) {
    const [xi, yi] = OUTLINE[i], [xj, yj] = OUTLINE[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const insideHeart = (r: () => number): V3 => {
  for (;;) {
    const x = r() * 32 - 16, y = r() * 30 - 13, keep = r(), z = r() * 2 - 1;
    if (!inHeart(x * 1.05, y * 1.05)) continue;
    const core = inHeart(x * 1.45, y * 1.45);
    if (core && keep > 0.6) continue;
    return [x, y, z * (core ? 150 : 70)];
  }
};
const makeParticles = (): P[] => {
  const r = rng(8);
  const n = () => (r() + r() + r() - 1.5) / 1.5;
  return Array.from({ length: N }, () => {
    const [hx, hy, hz] = insideHeart(r);
    return {
      a: r(), b: r(), c: r(), d: r(), e: r(), n1: n(), n2: n(), n3: n(),
      size: 0.7 + 2.4 * Math.pow(r(), 3), tw: r() * TAU, hue: r(),
      hx, hy, hz, rib: Math.floor(r() * 4),
    };
  });
};
const PARTICLES = makeParticles();

const particleAt = (p: P, t: number): [V3, number] => {
  const w1 = easeIO((t + 5 - p.d * 14) / 27);
  const w2 = easeIO((t - 78 - p.d * 12) / 24);
  const w3 = easeIO((t - 194 - p.d * 16) / 30);
  const w4 = easeIO((t - 314 - p.d * 16) / 32);
  let pos: V3 = [0, 0, 0], al = 0;
  const mix = (q: V3, a: number, w: number) => {
    if (w <= 0) return;
    pos = [lerp(pos[0], q[0], w), lerp(pos[1], q[1], w), lerp(pos[2], q[2], w)];
    al = lerp(al, a, w);
  };
  // Birth: a slowly turning galaxy that spills past the frame.
  {
    const a = p.a * TAU + t * 0.02, R = 240 + 1000 * Math.sqrt(p.b);
    pos = [Math.cos(a) * R, EIGHT_Y + Math.sin(a) * R * 1.15, (p.c - 0.5) * 1300];
    al = 0.85 * ss(0, 6, t + p.e * 5);
  }
  if (w1 > 0 && w2 < 1) {
    const q = eight((p.a + t * 0.0012) % 1);
    const s = 16 + 60 * p.c * p.c;
    mix([q[0] + p.n1 * s, q[1] + p.n2 * s, q[2] + p.n3 * s * 1.6 - 30], 0.95, w1);
  }
  if (w2 > 0 && w3 < 1) {
    const r = RIBBONS[p.rib], u = (p.a + t * (0.0035 + 0.002 * p.e)) % 1;
    const q = ribbon(r, u, t), s = 60 + 170 * p.c;
    mix([q[0] + p.n3 * 40, q[1] + p.n1 * s, q[2] + p.n2 * s - 40], 0.85 * ss(0, 0.06, u) * ss(1, 0.94, u), w2);
  }
  if (w3 > 0 && w4 < 1) {
    const a = p.a * TAU + t * (0.018 + 0.016 * p.b) * (p.rib % 2 ? 1 : -1);
    const R = 390 + 190 * p.c + 14 * p.n1;
    const q = rot([Math.cos(a) * R, Math.sin(a) * R, p.n2 * 26], { rx: [1.12, -1.05, 0.95, -1.25][p.rib], ry: 0.2, rz: [0.42, -0.42, -0.9, 0.9][p.rib] });
    mix([q[0], q[1] * 0.92 + RING_Y, q[2]], 0.9, w3);
  }
  if (w4 > 0) {
    const b = heartBeat(t), br = 1 + 0.012 * Math.sin(t * 0.09 + p.tw);
    // A tenth of them float free of the heart as rising embers.
    if (p.e > 0.88) {
      const life = (p.b + t * 0.008) % 1;
      mix([p.hx * HS * 1.25 + 30 * Math.sin(t * 0.05 + p.tw), HEART_Y + 260 - life * 900, p.hz], 0.8 * Math.sin(Math.PI * life), w4);
    } else {
      mix([p.hx * HS * b * br, HEART_Y + p.hy * HS * b * br, p.hz], 0.8, w4);
    }
  }
  // Swirl while in transit.
  const arc = (w: number) => Math.sin(Math.PI * clamp(w));
  const k = arc(w1) * (w2 > 0 ? 0 : 1) * 150 + arc(w2) * 190 + arc(w3) * 170 + arc(w4) * 170;
  if (k > 0.5) {
    const a = p.tw + t * 0.07;
    pos = [pos[0] + Math.cos(a) * k * (0.3 + p.c), pos[1] + Math.sin(a) * k * (0.3 + p.c), pos[2] + Math.cos(a * 1.3) * k];
  }
  return [pos, al];
};

type Ctx = CanvasRenderingContext2D;
const mk = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')!] as const;
};
const sprite = (stops: [number, string][]) => {
  const [c, x] = mk(128, 128);
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, s]) => gr.addColorStop(o, s));
  x.fillStyle = gr;
  x.fillRect(0, 0, 128, 128);
  return c;
};
let R: null | ReturnType<typeof makeRes> = null;
const makeRes = () => {
  const r = rng(25);
  const [noise, nx] = mk(256, 256);
  const id = nx.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = r() * 255;
    id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
    id.data[i + 3] = 13;
  }
  nx.putImageData(id, 0, 0);
  return {
    dots: [
      sprite([[0, 'rgba(255,250,236,1)'], [0.14, 'rgba(255,226,170,.9)'], [0.36, 'rgba(214,158,82,.28)'], [1, 'rgba(180,110,50,0)']]),
      sprite([[0, 'rgba(255,246,240,1)'], [0.14, 'rgba(255,200,178,.9)'], [0.36, 'rgba(206,120,98,.28)'], [1, 'rgba(170,80,60,0)']]),
    ],
    bokeh: [
      sprite([[0, 'rgba(226,170,96,.35)'], [0.7, 'rgba(226,170,96,.42)'], [0.86, 'rgba(255,218,158,.55)'], [1, 'rgba(226,170,96,0)']]),
      sprite([[0, 'rgba(214,130,108,.35)'], [0.7, 'rgba(214,130,108,.42)'], [0.86, 'rgba(255,200,182,.55)'], [1, 'rgba(214,130,108,0)']]),
    ],
    noise,
    scene: mk(W, H), small: mk(W / 4, H / 4), blur: mk(W / 4, H / 4), frame: mk(W, H),
  };
};

const drawParticles = (x: Ctx, t: number, cam: Cam, front: boolean) => {
  const { dots } = R!;
  x.globalCompositeOperation = 'lighter';
  x.lineCap = 'round';
  for (const p of PARTICLES) {
    const [w, al] = particleAt(p, t);
    if (w[2] < 0 !== front || al < 0.02) continue;
    const [px, py, f] = project(w, cam);
    if (px < -60 || px > W + 60 || py < -60 || py > H + 60) continue;
    const [w0] = particleAt(p, t - 0.6);
    const [qx, qy] = project(w0, cam);
    const tw = 0.55 + 0.45 * Math.sin(t * (0.12 + 0.1 * p.b) + p.tw);
    const dof = Math.abs(w[2]) / 620;
    const s = p.size * (1 + 0.8 * ss(26, 0, t)) * f * (1 + 1.4 * dof);
    const a = clamp((al * tw) / (1 + 1.6 * dof));
    const len = Math.hypot(px - qx, py - qy);
    if (len > 3.5) {
      x.globalAlpha = a * clamp(9 / len, 0.22, 0.8);
      x.strokeStyle = p.hue > 0.36 ? 'rgb(246,206,140)' : 'rgb(240,168,146)';
      x.lineWidth = s * 1.5;
      x.beginPath(); x.moveTo(qx, qy); x.lineTo(px, py); x.stroke();
    }
    const d = s * 9;
    x.globalAlpha = a;
    x.drawImage(dots[p.hue > 0.36 ? 0 : 1], px - d / 2, py - d / 2, d, d);
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
};

const DUST = (() => {
  const r = rng(77);
  return Array.from({ length: 34 }, () => ({ x: r(), y: r(), z: r(), s: r(), h: r(), p: r() * TAU }));
})();
const drawBokeh = (x: Ctx, t: number) => {
  x.globalCompositeOperation = 'lighter';
  for (const b of DUST) {
    const d = 26 + 120 * b.z * b.z;
    const px = ((b.x * 1.3 + 0.0006 * t * (b.s - 0.3) + 0.02 * Math.sin(t * 0.02 + b.p) + 2) % 1.3) - 0.15;
    const py = ((b.y * 1.3 - 0.0011 * t * (0.4 + b.z) + 4) % 1.3) - 0.15;
    // Kept faint through the middle, where the text sits.
    const mid = 1 - 0.75 * g(px, 0.5, 0.33);
    x.globalAlpha = 0.24 * mid * (0.6 + 0.4 * Math.sin(t * 0.05 + b.p));
    x.drawImage(R!.bokeh[b.h > 0.45 ? 0 : 1], px * W - d / 2, py * H - d / 2, d, d);
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
};

const drawBackground = (x: Ctx, t: number) => {
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#070405';
  x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'lighter';
  const blob = (cx: number, cy: number, r: number, c: string, a: number) => {
    const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, `rgba(${c},${a})`);
    gr.addColorStop(0.45, `rgba(${c},${a * 0.36})`);
    gr.addColorStop(1, `rgba(${c},0)`);
    x.fillStyle = gr;
    x.fillRect(0, 0, W, H);
  };
  const warm = 0.75 + 0.25 * Math.sin(t * 0.03);
  const s2 = ss(84, 110, t) * ss(222, 196, t), s4 = ss(322, 360, t);
  blob(540 + 260 * Math.sin(t * 0.013), 730 + 160 * Math.cos(t * 0.011) - 200 * s2, 980, '122,72,34', 0.42 * warm);
  blob(200 + 340 * Math.sin(t * 0.009 + 1), 1500 + 160 * Math.sin(t * 0.014), 900, '126,52,46', 0.3 + 0.14 * s2);
  blob(930 - 240 * Math.sin(t * 0.012), 300 + 170 * Math.cos(t * 0.016), 760, '104,42,44', 0.26);
  blob(540, 680, 700, '168,72,58', 0.34 * s4);
  x.globalCompositeOperation = 'source-over';
};

const flash = (x: Ctx, cx: number, cy: number, k: number) => {
  if (k < 0.01) return;
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = clamp(k);
  const d = R!.dots[0];
  x.drawImage(d, cx - 900, cy - 7, 1800, 14);
  x.drawImage(d, cx - 420 * k, cy - 420 * k, 840 * k, 840 * k);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
};

const renderOnce = (x: Ctx, t: number) => {
  const r = R!;
  const cam = camera(t);
  const [sc, s] = r.scene;
  s.globalCompositeOperation = 'source-over';
  s.clearRect(0, 0, W, H);
  drawParticles(s, t, cam, false);
  s.lineJoin = 'round';
  s.lineWidth = 1.1;
  for (const q of buildMesh(t, cam)) {
    const p = q.p;
    s.fillStyle = s.strokeStyle = q.c;
    s.beginPath();
    s.moveTo(p[0], p[1]); s.lineTo(p[2], p[3]); s.lineTo(p[4], p[5]); s.lineTo(p[6], p[7]);
    s.closePath(); s.fill(); s.stroke();
  }
  drawParticles(s, t, cam, true);
  const at = (v: V3) => project(v, cam);
  const f1 = at(eight(0.0)), f2 = at([0, RING_Y, 0]), f3 = at([0, HEART_Y - 120, 0]);
  flash(s, f1[0], f1[1], 0.8 * g(t, 42, 7));
  flash(s, f2[0], f2[1] - 120, 0.55 * g(t, 252, 8));
  flash(s, f3[0], f3[1], 0.95 * g(t, 370, 9));

  drawBackground(x, t);
  drawBokeh(x, t);
  x.drawImage(sc, 0, 0);
  // Bloom: tight halo plus a wide haze, both at quarter size.
  const [smC, sm] = r.small, [blC, bl] = r.blur;
  sm.clearRect(0, 0, W / 4, H / 4);
  sm.drawImage(sc, 0, 0, W / 4, H / 4);
  const amount = 0.5 + 0.3 * g(t, 44, 14) + 0.3 * g(t, 372, 24) + 0.14 * ss(345, 380, t);
  x.globalCompositeOperation = 'lighter';
  for (const [b, a] of [[4, 0.62], [20, 0.95]] as const) {
    bl.clearRect(0, 0, W / 4, H / 4);
    bl.filter = `blur(${b}px)`;
    bl.drawImage(smC, 0, 0);
    bl.filter = 'none';
    x.globalAlpha = clamp(amount * a);
    x.drawImage(blC, 0, 0, W, H);
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
};

export const renderFrame = (x: Ctx, t: number) => {
  R ??= makeRes();
  const r = R;
  // Accumulated sub-frames give true motion blur, only where things move fast.
  const fast = (t > 84 && t < 103) || (t > 196 && t < 216) || (t > 318 && t < 344);
  const n = fast ? (t < 103 ? 10 : 6) : 1;
  const [fc, f] = r.frame;
  for (let i = 0; i < n; i++) {
    renderOnce(f, t + (n > 1 ? (i / n) * 0.55 : 0));
    x.globalAlpha = 1 / (i + 1);
    x.drawImage(fc, 0, 0);
  }
  x.globalAlpha = 1;
  const v = x.createRadialGradient(W / 2, H * 0.47, 520, W / 2, H * 0.47, 1240);
  v.addColorStop(0, 'rgba(4,2,2,0)');
  v.addColorStop(1, 'rgba(4,2,2,.78)');
  x.fillStyle = v;
  x.fillRect(0, 0, W, H);
  // Film grain, which also keeps the dark gradients from banding.
  const gr = rng(Math.round(t) * 131);
  const ox = Math.floor(gr() * 256), oy = Math.floor(gr() * 256);
  x.globalCompositeOperation = 'overlay';
  for (let gx = -ox; gx < W; gx += 256) for (let gy = -oy; gy < H; gy += 256) x.drawImage(r.noise, gx, gy);
  x.globalCompositeOperation = 'source-over';
};
