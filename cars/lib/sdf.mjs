// Signed-distance modelling for castings: blocks, heads, gear cases, wheels, seats.
// A shape is a function (x, y, z) → distance (negative inside) with an optional bounding sphere
// `bs = [x, y, z, r]` used to skip far-away children. `mesh()` turns it into triangles with dual
// contouring, which keeps machined edges sharp while `smin` blends give the cast fillets.
import { Geo, M4, clamp, v3 } from './geo.mjs';
import fs from 'node:fs';
import { MeshoptSimplifier } from 'meshoptimizer';

const hyp = Math.hypot;
const withB = (f, bs) => { f.bs = bs; return f; };
const bsUnion = (list) => {
  let c = null;
  for (const f of list) {
    const b = f.bs; if (!b) return null;
    if (!c) { c = b.slice(); continue; }
    const d = hyp(b[0] - c[0], b[1] - c[1], b[2] - c[2]);
    if (d + b[3] <= c[3]) continue;
    if (d + c[3] <= b[3]) { c = b.slice(); continue; }
    const R = (d + b[3] + c[3]) / 2, k = (R - c[3]) / d;
    c = [c[0] + (b[0] - c[0]) * k, c[1] + (b[1] - c[1]) * k, c[2] + (b[2] - c[2]) * k, R];
  }
  return c;
};

// ---- primitives
export const sphere = (c, r) => withB((x, y, z) => hyp(x - c[0], y - c[1], z - c[2]) - r, [...c, r]);
export const box = (c, s, r = 0) => { // s = full size
  const hx = s[0] / 2 - r, hy = s[1] / 2 - r, hz = s[2] / 2 - r;
  return withB((x, y, z) => {
    const qx = Math.abs(x - c[0]) - hx, qy = Math.abs(y - c[1]) - hy, qz = Math.abs(z - c[2]) - hz;
    const ox = qx > 0 ? qx : 0, oy = qy > 0 ? qy : 0, oz = qz > 0 ? qz : 0;
    return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy, qz), 0) - r;
  }, [...c, hyp(s[0], s[1], s[2]) / 2]);
};
// cylinder / cone between points a and b; round = edge radius
export const cyl = (a, b, r, round = 0, r2 = r) => {
  const d = v3.sub(b, a), L = v3.len(d), u = v3.mul(d, 1 / L), same = r === r2;
  const h = L / 2, m = v3.lerp(a, b, 0.5);
  const slope = (r2 - r) / L, cosS = 1 / Math.sqrt(1 + slope * slope);
  return withB((x, y, z) => {
    const px = x - m[0], py = y - m[1], pz = z - m[2];
    const t = px * u[0] + py * u[1] + pz * u[2];
    const q2 = px * px + py * py + pz * pz - t * t, q = Math.sqrt(q2 > 0 ? q2 : 0);
    const rad = same ? r : r + slope * (clamp(t, -h, h) + h);
    const dx = (q - rad) * (same ? 1 : cosS) + round, dy = Math.abs(t) - h + round;
    const ox = dx > 0 ? dx : 0, oy = dy > 0 ? dy : 0;
    return Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(dx, dy), 0) - round;
  }, [...m, hyp(h, Math.max(r, r2))]);
};
export const capsule = (a, b, r, r2 = r) => {
  const d = v3.sub(b, a), l2 = v3.dot(d, d) || 1, m = v3.lerp(a, b, 0.5);
  return withB((x, y, z) => {
    const px = x - a[0], py = y - a[1], pz = z - a[2];
    const t = clamp((px * d[0] + py * d[1] + pz * d[2]) / l2, 0, 1);
    return hyp(px - d[0] * t, py - d[1] * t, pz - d[2] * t) - (r + (r2 - r) * t);
  }, [...m, Math.sqrt(l2) / 2 + Math.max(r, r2)]);
};
// rounded box beam from a to b (w across, h along `up`), for cast frames and arms
export const beam = (a, b, w, h, r = 6, up = [0, 0, 1], w2 = w, h2 = h) => {
  const m = M4.axisX(a, v3.sub(b, a), up), L = v3.dist(a, b), e = m.clone().invert().elements;
  const g = (x, y, z) => { const X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14], t = clamp(X / L, 0, 1); const qx = Math.abs(X - L / 2) - L / 2 - r + r, qy = Math.abs(Y) - (w + (w2 - w) * t) / 2 + r, qz = Math.abs(Z) - (h + (h2 - h) * t) / 2 + r; const ox = Math.max(qx, 0), oy = Math.max(qy, 0), oz = Math.max(qz, 0); return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy, qz), 0) - r; };
  g.bs = [...v3.lerp(a, b, 0.5), Math.hypot(L / 2, Math.max(w, w2) / 2, Math.max(h, h2) / 2) + r]; return g;
};
// round tube along a polyline (union of capsules)
export const pipe = (pts, r, k = 0) => {
  const segs = []; for (let i = 0; i + 1 < pts.length; i++) segs.push(capsule(pts[i], pts[i + 1], typeof r === 'function' ? r(i / (pts.length - 1)) : r, typeof r === 'function' ? r((i + 1) / (pts.length - 1)) : r));
  return k ? smin(k, ...segs) : union(...segs);
};
export const torus = (c, axis, R, r) => { const u = v3.norm(axis); return withB((x, y, z) => { const px = x - c[0], py = y - c[1], pz = z - c[2], t = px * u[0] + py * u[1] + pz * u[2], q = Math.sqrt(Math.max(0, px * px + py * py + pz * pz - t * t)); return hyp(q - R, t) - r; }, [...c, R + r]); };
// half space: keeps the side the normal points away from (n·(p − at) < 0 is inside)
export const plane = (at, n) => { const u = v3.norm(n), d = v3.dot(u, at); const f = (x, y, z) => u[0] * x + u[1] * y + u[2] * z - d; f.bs = null; return f; };

// 2D polygon distance (exact, signed); pts = [[a,b],…]
export const poly2 = (pts) => {
  const n = pts.length, X = Float64Array.from(pts, (p) => p[0]), Y = Float64Array.from(pts, (p) => p[1]);
  return (px, py) => {
    let d = Infinity, s = 1;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const ex = X[j] - X[i], ey = Y[j] - Y[i], wx = px - X[i], wy = py - Y[i];
      const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), bx = wx - ex * t, by = wy - ey * t, q = bx * bx + by * by;
      if (q < d) d = q;
      const c1 = py >= Y[i], c2 = py < Y[j], c3 = ex * wy > ey * wx;
      if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
    }
    return s * Math.sqrt(d);
  };
};
// extrude a 2D distance along an axis: axis 'x' uses (y,z), 'y' uses (x,z), 'z' uses (x,y); range [a,b]; r = edge rounding
export const ext = (f2, axis, a, b, r = 0, bs = null) => {
  const m = (a + b) / 2, h = (b - a) / 2;
  const g = axis === 'x' ? (x, y, z) => comb(f2(y, z), Math.abs(x - m) - h, r) : axis === 'y' ? (x, y, z) => comb(f2(x, z), Math.abs(y - m) - h, r) : (x, y, z) => comb(f2(x, y), Math.abs(z - m) - h, r);
  g.bs = bs; return g;
};
const comb = (d, w, r) => { d += r; w += r; const a = d > 0 ? d : 0, b = w > 0 ? w : 0; return Math.min(Math.max(d, w), 0) + Math.sqrt(a * a + b * b) - r; };
export const extPoly = (pts, axis, a, b, r = 0) => {
  let u0 = Infinity, u1 = -Infinity, w0 = Infinity, w1 = -Infinity;
  for (const [u, w] of pts) { u0 = Math.min(u0, u); u1 = Math.max(u1, u); w0 = Math.min(w0, w); w1 = Math.max(w1, w); }
  const m = (a + b) / 2, cu = (u0 + u1) / 2, cw = (w0 + w1) / 2, R = hyp((b - a) / 2, (u1 - u0) / 2, (w1 - w0) / 2);
  const c = axis === 'x' ? [m, cu, cw] : axis === 'y' ? [cu, m, cw] : [cu, cw, m];
  return ext(poly2(pts), axis, a, b, r, [...c, R]);
};
// revolve a 2D distance f2(axial, radius) about an axis through `at` along unit `dir`
export const rev = (f2, at, dir, bs = null) => { const u = v3.norm(dir); const g = (x, y, z) => { const px = x - at[0], py = y - at[1], pz = z - at[2], t = px * u[0] + py * u[1] + pz * u[2]; return f2(t, Math.sqrt(Math.max(0, px * px + py * py + pz * pz - t * t))); }; g.bs = bs; return g; };
export const revPoly = (pts, at, dir) => { let R = 0; for (const [t, r] of pts) R = Math.max(R, hyp(t, r)); return rev(poly2(pts), at, dir, [...at, R]); };

// ---- operators
export const union = (...l) => {
  l = l.flat(Infinity).filter(Boolean);
  if (l.length === 1) return l[0];
  const n = l.length, B = l.map((f) => f.bs || null);
  const g = (x, y, z) => {
    let d = Infinity;
    for (let i = 0; i < n; i++) {
      const b = B[i];
      if (b) { const e = hyp(x - b[0], y - b[1], z - b[2]) - b[3]; if (e > d) continue; }
      const v = l[i](x, y, z); if (v < d) d = v;
    }
    return d;
  };
  g.bs = bsUnion(l); return g;
};
// smooth union with blend radius k (polynomial, order-independent enough for casting fillets)
export const smin = (k, ...l) => {
  l = l.flat(Infinity).filter(Boolean);
  if (l.length === 1) return l[0];
  const n = l.length, B = l.map((f) => f.bs || null);
  const g = (x, y, z) => {
    let d = 1e9;
    for (let i = 0; i < n; i++) {
      const b = B[i];
      if (b) { const e = hyp(x - b[0], y - b[1], z - b[2]) - b[3]; if (e > d + k) continue; }
      const v = l[i](x, y, z), h = k - Math.abs(d - v);
      d = (v < d ? v : d) - (h > 0 ? (h * h) / (4 * k) : 0);
    }
    return d;
  };
  const b = bsUnion(l); if (b) b[3] += k * 0.3; g.bs = b; return g;
};
export const inter = (...l) => { l = l.flat(Infinity).filter(Boolean); const g = (x, y, z) => { let d = -Infinity; for (const f of l) { const v = f(x, y, z); if (v > d) d = v; } return d; }; g.bs = l.map((f) => f.bs).filter(Boolean).sort((a, b) => a[3] - b[3])[0] || null; return g; };
export const sinter = (k, a, b) => { const g = (x, y, z) => { const p = a(x, y, z), q = b(x, y, z), h = k - Math.abs(p - q); return (p > q ? p : q) + (h > 0 ? (h * h) / (4 * k) : 0); }; g.bs = a.bs || b.bs; return g; };
export const sub = (a, ...cut) => {
  const c = cut.flat(Infinity).filter(Boolean), B = c.map((f) => f.bs || null), n = c.length;
  const g = (x, y, z) => {
    let d = a(x, y, z);
    for (let i = 0; i < n; i++) {
      const b = B[i];
      if (b) { const e = hyp(x - b[0], y - b[1], z - b[2]) - b[3]; if (-e < d) continue; }
      const v = -c[i](x, y, z); if (v > d) d = v;
    }
    return d;
  };
  g.bs = a.bs; return g;
};
export const ssub = (k, a, ...cut) => { const c = union(...cut); const g = (x, y, z) => { const p = a(x, y, z), q = -c(x, y, z), h = k - Math.abs(p - q); return (p > q ? p : q) + (h > 0 ? (h * h) / (4 * k) : 0); }; g.bs = a.bs; return g; };
export const offset = (f, r) => { const g = (x, y, z) => f(x, y, z) - r; if (f.bs) g.bs = [f.bs[0], f.bs[1], f.bs[2], f.bs[3] + Math.max(0, r)]; return g; };
export const shell = (f, t) => { const g = (x, y, z) => { const d = f(x, y, z); return Math.max(d, -(d + t)); }; g.bs = f.bs; return g; };
export const mirrorY = (f) => { const g = (x, y, z) => f(x, y < 0 ? -y : y, z); if (f.bs) g.bs = [f.bs[0], 0, f.bs[2], hyp(0, Math.abs(f.bs[1])) + f.bs[3]]; return g; };
// rigid transform: shape defined in local coordinates placed by matrix m (rotation + translation only)
export const xf = (f, m) => {
  const e = m.clone().invert().elements;
  const g = (x, y, z) => f(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
  if (f.bs) { const q = m.elements, b = f.bs; g.bs = [q[0] * b[0] + q[4] * b[1] + q[8] * b[2] + q[12], q[1] * b[0] + q[5] * b[1] + q[9] * b[2] + q[13], q[2] * b[0] + q[6] * b[1] + q[10] * b[2] + q[14], b[3]]; }
  return g;
};
export const move = (f, x, y, z) => xf(f, M4.t(x, y, z));
// n copies about an axis (through at, along X/Y/Z) by folding the angle: cheap for any n
export const polar = (f, n, axis = 'x', at = [0, 0, 0]) => {
  const w = (Math.PI * 2) / n;
  const g = (x, y, z) => {
    let u, v; x -= at[0]; y -= at[1]; z -= at[2];
    if (axis === 'x') { u = y; v = z; } else if (axis === 'y') { u = z; v = x; } else { u = x; v = y; }
    const r = Math.sqrt(u * u + v * v); let a = Math.atan2(v, u); a -= w * Math.round(a / w);
    const uu = r * Math.cos(a), vv = r * Math.sin(a);
    return axis === 'x' ? f(x + at[0], uu + at[1], vv + at[2]) : axis === 'y' ? f(vv + at[0], y + at[1], uu + at[2]) : f(uu + at[0], vv + at[1], z + at[2]);
  };
  if (f.bs) { const b = f.bs, d = axis === 'x' ? hyp(b[1] - at[1], b[2] - at[2]) : axis === 'y' ? hyp(b[0] - at[0], b[2] - at[2]) : hyp(b[0] - at[0], b[1] - at[1]); g.bs = axis === 'x' ? [b[0], at[1], at[2], d + b[3]] : axis === 'y' ? [at[0], b[1], at[2], d + b[3]] : [at[0], at[1], b[2], d + b[3]]; }
  return g;
};
// copies along a list of offsets [[dx,dy,dz],…]
export const array = (f, offs) => union(...offs.map((o) => move(f, ...o)));

export function grad(f, x, y, z, e = 0.05) { // tetrahedral gradient
  const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e);
  const gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d, l = hyp(gx, gy, gz) || 1;
  return [gx / l, gy / l, gz / l];
}

await MeshoptSimplifier.ready;

// Simplify to an absolute error in mm; keeps topology and hard edges well enough for castings.
export function simplify(g, err, { target = 0, normalsWeight = 0, lock = null, lockBorder = false } = {}) {
  if (!err || !g.i.length) return g;
  const pos = Float32Array.from(g.p), idx = Uint32Array.from(g.i);
  const flags = ['ErrorAbsolute']; if (lockBorder) flags.push('LockBorder');
  let out;
  if (g.n && normalsWeight) {
    out = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, Float32Array.from(g.n), 3, [normalsWeight, normalsWeight, normalsWeight], lock, target * 3, err, flags)[0];
  } else out = MeshoptSimplifier.simplify(idx, pos, 3, target * 3, err, flags)[0];
  const map = new Int32Array(g.nv).fill(-1), p = [], n = g.n ? [] : null, o = new Uint32Array(out.length);
  let c = 0;
  for (let k = 0; k < out.length; k++) {
    const v = out[k];
    if (map[v] < 0) { map[v] = c++; p.push(g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]); if (n) n.push(g.n[v * 3], g.n[v * 3 + 1], g.n[v * 3 + 2]); }
    o[k] = map[v];
  }
  return new Geo(Float64Array.from(p), o, n ? Float32Array.from(n) : null);
}

// Dual contouring. bounds {min,max} (default: bounding sphere), h = cell size.
// err = simplification error (mm, 0 = none). Returns a shaded Geo.
// Meshes are cached per build (MESH_DIR); with MESH_SHARD=k/n a helper process computes every n-th one,
// so cars/build.mjs can spread the work over the CPU cores (see there).
const CACHE = process.env.MESH_DIR || '', SHARD = (process.env.MESH_SHARD || '').split('/').map(Number);
let calls = 0;
export function resetCalls() { calls = 0; }
export function mesh(f, opt = {}) {
  if (!CACHE) return meshNow(f, opt);
  const id = calls++, file = `${CACHE}/${id}.bin`;
  if (fs.existsSync(file)) { const b = fs.readFileSync(file), u = new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + 8)), np = u[0], ni = u[1], at = (T, o, n) => new T(b.buffer.slice(b.byteOffset + o, b.byteOffset + o + n * T.BYTES_PER_ELEMENT)); return new Geo(at(Float64Array, 8, np), at(Uint32Array, 8 + np * 12, ni), at(Float32Array, 8 + np * 8, np)); }
  if (SHARD.length === 2 && id % SHARD[1] !== SHARD[0]) return new Geo(new Float64Array([0, 0, 0, 1, 0, 0, 0, 1, 0]), new Uint32Array([0, 1, 2]), new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1]));
  const g = meshNow(f, opt), P = Float64Array.from(g.p), N = Float32Array.from(g.n), I = Uint32Array.from(g.i);
  fs.writeFileSync(`${file}.${process.pid}`, Buffer.concat([Buffer.from(new Uint32Array([P.length, I.length]).buffer), Buffer.from(P.buffer), Buffer.from(N.buffer), Buffer.from(I.buffer)])); fs.renameSync(`${file}.${process.pid}`, file);
  return g;
}
function meshNow(f, { min, max, h = 3, err = null, sharp = 0.02, crease = 38, name = '' } = {}) {
  if (!min) { const b = f.bs; if (!b) throw new Error(`sdf.mesh: no bounds ${name}`); min = [b[0] - b[3] - h, b[1] - b[3] - h, b[2] - b[3] - h]; max = [b[0] + b[3] + h, b[1] + b[3] + h, b[2] + b[3] + h]; }
  const nx = Math.ceil((max[0] - min[0]) / h) + 1, ny = Math.ceil((max[1] - min[1]) / h) + 1, nz = Math.ceil((max[2] - min[2]) / h) + 1;
  const sx = 1, sy = nx, sz = nx * ny, total = nx * ny * nz;
  if (total > 3e8) throw new Error(`sdf.mesh: grid too large ${nx}×${ny}×${nz} ${name}`);
  const D = new Float32Array(total).fill(NaN);
  const B = 8, hd = (B * h * Math.sqrt(3)) / 2 + h;
  const blocks = [];
  for (let k = 0; k < nz - 1; k += B) for (let j = 0; j < ny - 1; j += B) for (let i = 0; i < nx - 1; i += B) {
    const d = f(min[0] + (i + B / 2) * h, min[1] + (j + B / 2) * h, min[2] + (k + B / 2) * h);
    if (Math.abs(d) <= hd * 1.15) blocks.push(i, j, k);
  }
  for (let b = 0; b < blocks.length; b += 3) {
    const i1 = Math.min(blocks[b] + B, nx - 1), j1 = Math.min(blocks[b + 1] + B, ny - 1), k1 = Math.min(blocks[b + 2] + B, nz - 1);
    for (let k = blocks[b + 2]; k <= k1; k++) for (let j = blocks[b + 1]; j <= j1; j++) for (let i = blocks[b]; i <= i1; i++) {
      const id = i + j * sy + k * sz;
      if (D[id] !== D[id]) { let v = f(min[0] + i * h, min[1] + j * h, min[2] + k * h); if (Math.abs(v) < 1e-5) v = 1e-5; D[id] = v; }
    }
  }
  // edge crossings (hermite data), cached per edge
  const edge = new Map(), EP = [];
  const cross = (id, axis, x, y, z) => {
    const key = id * 3 + axis; let e = edge.get(key);
    if (e !== undefined) return e;
    const o = axis === 0 ? sx : axis === 1 ? sy : sz;
    let a = D[id], b = D[id + o], t0 = 0, t1 = 1;
    const at = (t) => (axis === 0 ? f(x + t * h, y, z) : axis === 1 ? f(x, y + t * h, z) : f(x, y, z + t * h));
    let t = a / (a - b);
    for (let s = 0; s < 5; s++) { const v = at(t); if (Math.abs(v) < h * 1e-3) break; if (v < 0 === a < 0) { a = v; t0 = t; } else { b = v; t1 = t; } t = t0 + (t1 - t0) * clamp(a / (a - b), 0.08, 0.92); }
    const px = axis === 0 ? x + t * h : x, py = axis === 1 ? y + t * h : y, pz = axis === 2 ? z + t * h : z;
    const g = grad(f, px, py, pz, h * 0.02);
    e = EP.length / 6; EP.push(px, py, pz, g[0], g[1], g[2]); edge.set(key, e); return e;
  };
  const cellV = new Map(), P = [];
  const EDG = [[0, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1], [1, 0, 0, 1], [0, 0, 1, 1], [1, 0, 1, 1], [0, 0, 0, 2], [1, 0, 0, 2], [0, 1, 0, 2], [1, 1, 0, 2]];
  const cells = [];
  for (let b = 0; b < blocks.length; b += 3) {
    const i1 = Math.min(blocks[b] + B, nx - 1), j1 = Math.min(blocks[b + 1] + B, ny - 1), k1 = Math.min(blocks[b + 2] + B, nz - 1);
    for (let k = blocks[b + 2]; k < k1; k++) for (let j = blocks[b + 1]; j < j1; j++) for (let i = blocks[b]; i < i1; i++) {
      const id = i + j * sy + k * sz;
      const s = (D[id] < 0) + (D[id + sx] < 0) + (D[id + sy] < 0) + (D[id + sx + sy] < 0) + (D[id + sz] < 0) + (D[id + sx + sz] < 0) + (D[id + sy + sz] < 0) + (D[id + sx + sy + sz] < 0);
      if (s === 0 || s === 8) continue;
      let a00 = 0, a01 = 0, a02 = 0, a11 = 0, a12 = 0, a22 = 0, b0 = 0, b1 = 0, b2 = 0, mx = 0, my = 0, mz = 0, n = 0;
      const x0 = min[0] + i * h, y0 = min[1] + j * h, z0 = min[2] + k * h;
      for (const [di, dj, dk, ax] of EDG) {
        const q = id + di * sx + dj * sy + dk * sz, o = ax === 0 ? sx : ax === 1 ? sy : sz;
        if (D[q] < 0 === D[q + o] < 0) continue;
        const e = cross(q, ax, x0 + di * h, y0 + dj * h, z0 + dk * h) * 6;
        const px = EP[e], py = EP[e + 1], pz = EP[e + 2], gx = EP[e + 3], gy = EP[e + 4], gz = EP[e + 5], c = gx * px + gy * py + gz * pz;
        a00 += gx * gx; a01 += gx * gy; a02 += gx * gz; a11 += gy * gy; a12 += gy * gz; a22 += gz * gz;
        b0 += gx * c; b1 += gy * c; b2 += gz * c; mx += px; my += py; mz += pz; n++;
      }
      mx /= n; my /= n; mz /= n;
      const l = sharp * n; a00 += l; a11 += l; a22 += l;
      b0 += l * mx; b1 += l * my; b2 += l * mz;
      const c00 = a11 * a22 - a12 * a12, c01 = a02 * a12 - a01 * a22, c02 = a01 * a12 - a02 * a11, det = a00 * c00 + a01 * c01 + a02 * c02;
      let X, Y, Z;
      if (Math.abs(det) > 1e-12) {
        X = (c00 * b0 + c01 * b1 + c02 * b2) / det;
        Y = (c01 * b0 + (a00 * a22 - a02 * a02) * b1 + (a01 * a02 - a00 * a12) * b2) / det;
        Z = (c02 * b0 + (a01 * a02 - a00 * a12) * b1 + (a00 * a11 - a01 * a01) * b2) / det;
      } else { X = mx; Y = my; Z = mz; }
      const sl = h * 0.05; // stay inside the cell
      X = clamp(X, x0 - sl, x0 + h + sl); Y = clamp(Y, y0 - sl, y0 + h + sl); Z = clamp(Z, z0 - sl, z0 + h + sl);
      cellV.set(id, P.length / 3); cells.push(i, j, k); P.push(X, Y, Z);
    }
  }
  // quads around every crossing edge
  const I = [];
  const quad = (a, b, c, d, flip) => {
    if (a === undefined || b === undefined || c === undefined || d === undefined) return;
    if (flip) { const t = b; b = d; d = t; }
    const dl = (u, w) => (P[u * 3] - P[w * 3]) ** 2 + (P[u * 3 + 1] - P[w * 3 + 1]) ** 2 + (P[u * 3 + 2] - P[w * 3 + 2]) ** 2;
    if (dl(a, c) <= dl(b, d)) I.push(a, b, c, a, c, d); else I.push(a, b, d, b, c, d);
  };
  for (const key of edge.keys()) {
    const axis = key % 3, id = (key - axis) / 3, neg = D[id] < 0;
    if (axis === 0) quad(cellV.get(id), cellV.get(id - sy), cellV.get(id - sy - sz), cellV.get(id - sz), !neg);
    else if (axis === 1) quad(cellV.get(id), cellV.get(id - sz), cellV.get(id - sz - sx), cellV.get(id - sx), !neg);
    else quad(cellV.get(id), cellV.get(id - sx), cellV.get(id - sx - sy), cellV.get(id - sy), !neg);
  }
  let g = new Geo(Float64Array.from(P), Uint32Array.from(I));
  if (g.volume() < 0) g.flipWinding();
  if (err === null) err = h * 0.06;
  if (err) g = simplify(g, err);
  return shadeBySDF(g, f, h, crease);
}

// normals from the distance gradient, sampled a little inside each triangle so hard edges split
export function shadeBySDF(g, f, h, crease = 38) {
  const p = g.p, idx = g.i, P = [], N = [], I = new Uint32Array(idx.length), made = new Map();
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
    const cx = (p[a] + p[b] + p[c]) / 3, cy = (p[a + 1] + p[b + 1] + p[c + 1]) / 3, cz = (p[a + 2] + p[b + 2] + p[c + 2]) / 3;
    const fn = v3.norm(v3.cross([p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]], [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]]));
    for (let q = 0; q < 3; q++) {
      const v = idx[t + q], k = v * 3, dx = cx - p[k], dy = cy - p[k + 1], dz = cz - p[k + 2], l = hyp(dx, dy, dz) || 1, s = Math.min(h * 0.35, l * 0.5) / l;
      let n = grad(f, p[k] + dx * s, p[k + 1] + dy * s, p[k + 2] + dz * s, h * 0.05);
      if (v3.dot(n, fn) < Math.cos(crease * Math.PI / 180)) n = fn; // sampled across an edge
      let list = made.get(v), id = -1;
      if (list) { for (const m of list) if (N[m * 3] * n[0] + N[m * 3 + 1] * n[1] + N[m * 3 + 2] * n[2] > 0.985) { id = m; break; } } else { list = []; made.set(v, list); }
      if (id < 0) { id = P.length / 3; P.push(p[k], p[k + 1], p[k + 2]); N.push(n[0], n[1], n[2]); list.push(id); }
      I[t + q] = id;
    }
  }
  return new Geo(Float64Array.from(P), I, Float32Array.from(N));
}

// Split a mesh into [rest, faces lying on the cut volume's surface] — section faces get their own finish.
export function splitBySurface(g, cut, eps = 0.4) {
  const A = [], B = [], p = g.p, n = g.n;
  for (let t = 0; t < g.i.length; t += 3) {
    let on = true;
    for (let q = 0; q < 3 && on; q++) { const k = g.i[t + q] * 3; if (Math.abs(cut(p[k], p[k + 1], p[k + 2])) > eps) on = false; }
    if (on) { // the centroid too, and the face must look along the cut's gradient
      const a = g.i[t] * 3, b = g.i[t + 1] * 3, c = g.i[t + 2] * 3;
      const cx = (p[a] + p[b] + p[c]) / 3, cy = (p[a + 1] + p[b + 1] + p[c + 1]) / 3, cz = (p[a + 2] + p[b + 2] + p[c + 2]) / 3;
      const gr = grad(cut, cx, cy, cz, 0.05), nn = n ? [n[a] + n[b] + n[c], n[a + 1] + n[b + 1] + n[c + 1], n[a + 2] + n[b + 2] + n[c + 2]] : gr;
      on = Math.abs(cut(cx, cy, cz)) < eps && v3.dot(v3.norm(nn), gr) < -0.8;
    }
    (on ? B : A).push(g.i[t], g.i[t + 1], g.i[t + 2]);
  }
  const pick = (I) => { const map = new Map(), P = [], N = [], O = []; for (const v of I) { let m = map.get(v); if (m === undefined) { m = P.length / 3; P.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); if (n) N.push(n[v * 3], n[v * 3 + 1], n[v * 3 + 2]); map.set(v, m); } O.push(m); } return new Geo(P, O, n ? N : null); };
  return [pick(A), pick(B)];
}
