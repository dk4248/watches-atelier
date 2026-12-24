// Bodywork: Catmull-Clark surfaces that pass exactly through measured points, cut into panels along
// real shut lines (constant gap, rolled edge, return flange).
import { Geo, clamp, v3 } from './geo.mjs';
import { poly2, simplify } from './sdf.mjs';

const EK = 67108864; // 2^26: edge key = lo * EK + hi
const ek = (a, b) => (a < b ? a * EK + b : b * EK + a);

// ---- control cage ------------------------------------------------------------------------------
export class Cage {
  constructor({ weld = 0.6 } = {}) { this.T = []; this.F = []; this.tag = []; this.S = new Map(); this.cell = new Map(); this.w = weld; this.tags = []; this.tol = []; this.pin = new Set(); }
  vid(p) {
    const w = this.w, q = [Math.round(p[0] / w), Math.round(p[1] / w), Math.round(p[2] / w)];
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      const v = this.cell.get(`${q[0] + i},${q[1] + j},${q[2] + k}`);
      if (v !== undefined && v3.dist(this.T[v], p) <= w) return v;
    }
    const id = this.T.length; this.T.push([p[0], p[1], p[2]]); this.cell.set(`${q[0]},${q[1]},${q[2]}`, id); return id;
  }
  tagId(t) { let k = this.tags.indexOf(t); if (k < 0) { k = this.tags.length; this.tags.push(t); } return k; }
  // rows[r][c] = [x,y,z] or null (hole). creaseRow / creaseCol: { index: sharpness }. Faces are oriented
  // so that (column direction × row direction) points outwards; flip reverses.
  // flip: true / false, or null = decide by itself (faces look away from the car's centre line)
  grid(rows, { tag = 'body', creaseRow = {}, creaseCol = {}, flip = null, closedCols = false, skip = null, tagOf = null, core = [0, 2600, 500] } = {}) {
    const R = rows.length, C = rows[0].length, id = rows.map((r) => r.map((p) => (p ? this.vid(p) : -1))), t = this.tagId(tag);
    const cc = closedCols ? C : C - 1;
    if (flip === null) {
      let s = 0;
      for (let r = 0; r + 1 < R; r++) for (let c = 0; c < cc; c++) {
        const a = rows[r][c], b = rows[r][(c + 1) % C], d = rows[r + 1][c]; if (!a || !b || !d) continue;
        const n = v3.cross(v3.sub(b, a), v3.sub(d, a)); s += v3.dot(n, v3.sub(a, [clamp(a[0], core[0], core[1]), 0, core[2]]));
      }
      flip = s < 0;
    }
    for (let r = 0; r + 1 < R; r++) for (let c = 0; c < cc; c++) {
      if (skip && skip(r, c)) continue;
      const a = id[r][c], b = id[r][(c + 1) % C], d = id[r + 1][c], e = id[r + 1][(c + 1) % C];
      const q = flip ? [a, d, e, b] : [a, b, e, d];
      if (q.includes(-1)) continue;
      const u = q.filter((v, k) => q.indexOf(v) === k);
      if (u.length < 3) continue;
      this.F.push(u.length === 3 ? [u[0], u[1], u[2], -1] : q); this.tag.push(tagOf ? this.tagId(tagOf(r, c)) : t);
    }
    for (const [r, s] of Object.entries(creaseRow)) for (let c = 0; c < cc; c++) { const a = id[r][c], b = id[r][(c + 1) % C]; if (a >= 0 && b >= 0 && a !== b) this.S.set(ek(a, b), s); }
    for (const [c, s] of Object.entries(creaseCol)) for (let r = 0; r + 1 < R; r++) { const a = id[r][c], b = id[r + 1][c]; if (a >= 0 && b >= 0 && a !== b) this.S.set(ek(a, b), s); }
    return id;
  }
  // crease along an existing vertex path (points must already be in the cage)
  crease(pts, s) { for (let k = 0; k + 1 < pts.length; k++) { const a = this.vid(pts[k]), b = this.vid(pts[k + 1]); if (a !== b) this.S.set(ek(a, b), s); } }
  // mirror the half cage (y >= 0) to the full car; points with |y| < eps lie on the centre plane
  mirrored(eps = 0.3) {
    const o = new Cage({ weld: this.w }), n = this.T.length, map = new Int32Array(n);
    o.T = this.T.map((p) => (Math.abs(p[1]) < eps ? [p[0], 0, p[2]] : p.slice()));
    for (let v = 0; v < n; v++) { const p = o.T[v]; if (p[1] === 0) map[v] = v; else { map[v] = o.T.length; o.T.push([p[0], -p[1], p[2]]); } }
    o.tags = this.tags.slice();
    this.F.forEach((f, k) => { o.F.push(f.slice()); o.tag.push(this.tag[k]); });
    this.F.forEach((f, k) => { const m = f.map((v) => (v < 0 ? -1 : map[v])); o.F.push(m[3] < 0 ? [m[0], m[2], m[1], -1] : [m[0], m[3], m[2], m[1]]); o.tag.push(this.tag[k]); });
    for (const [key, s] of this.S) { const b = key % EK, a = (key - b) / EK; o.S.set(key, s); o.S.set(ek(map[a], map[b]), s); }
    return o;
  }
  // control points whose limit surface passes through the targets T
  solve({ iter = 90, w = 1.55 } = {}) {
    const n = this.T.length, T = Float64Array.from(this.T.flat()), V = Float64Array.from(T);
    const topo = topology(n, this.F, this.S), L = new Float64Array(n * 3);
    let err = 0;
    for (let k = 0; k < iter; k++) {
      limit(V, topo, L);
      err = 0;
      for (let q = 0; q < n * 3; q++) { const d = T[q] - L[q]; V[q] += d * w; if (Math.abs(d) > err) err = Math.abs(d); }
    }
    this.residual = err; Cage.last = err;
    return V;
  }
}

function topology(n, F, S) {
  const E = new Map(); // key → [f1, f2]
  const vf = Array.from({ length: n }, () => []), ve = Array.from({ length: n }, () => []);
  F.forEach((f, k) => { const m = f[3] < 0 ? 3 : 4; for (let q = 0; q < m; q++) { const a = f[q], b = f[(q + 1) % m], key = ek(a, b); vf[a].push(k); let e = E.get(key); if (!e) { e = [k, -1]; E.set(key, e); ve[a].push(b); ve[b].push(a); } else e[1] = k; } });
  const kind = new Uint8Array(n), cr = new Int32Array(n * 2).fill(-1);
  for (let v = 0; v < n; v++) {
    const sharp = ve[v].filter((u) => { const key = ek(u, v), e = E.get(key); return e[1] < 0 || (S.get(key) || 0) >= 1; });
    const bnd = ve[v].filter((u) => E.get(ek(u, v))[1] < 0).length;
    if (sharp.length === 2 && !(bnd === 2 && vf[v].length === 1)) { kind[v] = 1; cr[v * 2] = sharp[0]; cr[v * 2 + 1] = sharp[1]; } else if (sharp.length > 2 || (bnd === 2 && vf[v].length === 1)) kind[v] = 2;
  }
  return { n, F, vf, ve, kind, cr };
}
function limit(V, { n, F, vf, ve, kind, cr }, L) {
  for (let v = 0; v < n; v++) {
    const q = v * 3;
    if (kind[v] === 2 || !vf[v].length) { L[q] = V[q]; L[q + 1] = V[q + 1]; L[q + 2] = V[q + 2]; continue; }
    if (kind[v] === 1) { const a = cr[v * 2] * 3, b = cr[v * 2 + 1] * 3; for (let c = 0; c < 3; c++) L[q + c] = (V[a + c] + 4 * V[q + c] + V[b + c]) / 6; continue; }
    const m = ve[v].length; let ex = 0, ey = 0, ez = 0, fx = 0, fy = 0, fz = 0;
    for (const u of ve[v]) { ex += V[u * 3]; ey += V[u * 3 + 1]; ez += V[u * 3 + 2]; }
    for (const k of vf[v]) { // face corner opposite v (quads); triangles use the edge midpoint
      const f = F[k];
      if (f[3] < 0) { for (const u of f) if (u >= 0 && u !== v) { fx += V[u * 3] / 2; fy += V[u * 3 + 1] / 2; fz += V[u * 3 + 2] / 2; } } else { const u = f[(f.indexOf(v) + 2) % 4]; fx += V[u * 3]; fy += V[u * 3 + 1]; fz += V[u * 3 + 2]; }
    }
    const d = m * (m + 5);
    L[q] = (m * m * V[q] + 4 * ex + fx) / d; L[q + 1] = (m * m * V[q + 1] + 4 * ey + fy) / d; L[q + 2] = (m * m * V[q + 2] + 4 * ez + fz) / d;
  }
}

// One Catmull-Clark step. V flat positions, F quads ([a,b,c,d], d = -1 for triangles), S edge → sharpness
function step(V, F, S, tag) {
  const n = V.length / 3, nf = F.length, E = new Map();
  let ne = 0;
  const eA = [], eB = [], f1 = [], f2 = [];
  const fe = new Int32Array(nf * 4).fill(-1);
  for (let k = 0; k < nf; k++) {
    const f = F[k], m = f[3] < 0 ? 3 : 4;
    for (let q = 0; q < m; q++) { const a = f[q], b = f[(q + 1) % m], key = ek(a, b); let e = E.get(key); if (e === undefined) { e = ne++; E.set(key, e); eA.push(a); eB.push(b); f1.push(k); f2.push(-1); } else f2[e] = k; fe[k * 4 + q] = e; }
  }
  const O = new Float64Array((n + ne + nf) * 3), oF = (n + ne) * 3, oE = n * 3;
  for (let k = 0; k < nf; k++) { const f = F[k], m = f[3] < 0 ? 3 : 4; for (let c = 0; c < 3; c++) { let s = 0; for (let q = 0; q < m; q++) s += V[f[q] * 3 + c]; O[oF + k * 3 + c] = s / m; } }
  const sh = new Float64Array(ne);
  for (let e = 0; e < ne; e++) { const s = f2[e] < 0 ? 1e9 : S.get(ek(eA[e], eB[e])) || 0; sh[e] = s; for (let c = 0; c < 3; c++) { const mid = (V[eA[e] * 3 + c] + V[eB[e] * 3 + c]) / 2; let x = mid; if (s < 1) { const sm = (mid * 2 + O[oF + f1[e] * 3 + c] + O[oF + f2[e] * 3 + c]) / 4; x = sm + (mid - sm) * s; } O[oE + e * 3 + c] = x; } }
  // vertex rule accumulators
  const val = new Int32Array(n), fs = new Float64Array(n * 3), es = new Float64Array(n * 3), cs = new Float64Array(n * 3), nc = new Int32Array(n), ss = new Float64Array(n), nfv = new Int32Array(n);
  for (let k = 0; k < nf; k++) { const f = F[k], m = f[3] < 0 ? 3 : 4; for (let q = 0; q < m; q++) { const v = f[q]; nfv[v]++; for (let c = 0; c < 3; c++) fs[v * 3 + c] += O[oF + k * 3 + c]; } }
  for (let e = 0; e < ne; e++) for (const [v, u] of [[eA[e], eB[e]], [eB[e], eA[e]]]) { val[v]++; for (let c = 0; c < 3; c++) es[v * 3 + c] += (V[v * 3 + c] + V[u * 3 + c]) / 2; if (sh[e] > 0) { nc[v]++; ss[v] += Math.min(sh[e], 1e6); for (let c = 0; c < 3; c++) cs[v * 3 + c] += V[u * 3 + c]; } }
  for (let v = 0; v < n; v++) {
    const m = val[v]; if (!m) continue;
    for (let c = 0; c < 3; c++) {
      const P = V[v * 3 + c], q = v * 3 + c;
      let sm = m === nfv[v] ? (fs[q] / nfv[v] + (2 * es[q]) / m + (m - 3) * P) / m : P;
      if (nc[v] === 2) { const cr = (cs[q] + 6 * P) / 8, t = Math.min(1, ss[v] / 2); sm = m === nfv[v] ? sm + (cr - sm) * t : (nfv[v] === 1 ? P : cr); } else if (nc[v] > 2) { const t = Math.min(1, ss[v] / nc[v]); sm += (P - sm) * t; }
      O[q] = sm;
    }
  }
  const F2 = [], tag2 = [], S2 = new Map();
  for (let k = 0; k < nf; k++) { const f = F[k], m = f[3] < 0 ? 3 : 4, fp = n + ne + k; for (let q = 0; q < m; q++) { F2.push([f[q], n + fe[k * 4 + q], fp, n + fe[k * 4 + ((q + m - 1) % m)]]); tag2.push(tag[k]); } }
  for (let e = 0; e < ne; e++) if (sh[e] > 1 && sh[e] < 1e8) { S2.set(ek(eA[e], n + e), sh[e] - 1); S2.set(ek(eB[e], n + e), sh[e] - 1); }
  return { V: O, F: F2, S: S2, tag: tag2 };
}

// Subdivide a cage; returns { geo, tag } (tag per triangle) with smooth normals (hard only at `crease`°)
export function subdivide(cage, level = 4, { crease = 50, solve = true } = {}) {
  let m = { V: solve ? cage.solve() : Float64Array.from(cage.T.flat()), F: cage.F, S: cage.S, tag: cage.tag };
  for (let k = 0; k < level; k++) m = step(m.V, m.F, m.S, m.tag);
  const V = m.V, I = new Uint32Array(m.F.length * 6), tg = new Uint8Array(m.F.length * 2);
  const d2 = (a, b) => (V[a * 3] - V[b * 3]) ** 2 + (V[a * 3 + 1] - V[b * 3 + 1]) ** 2 + (V[a * 3 + 2] - V[b * 3 + 2]) ** 2;
  let o = 0; m.F.forEach((f, k) => { const [a, b, c, d] = f; if (d2(a, c) <= d2(b, d)) I.set([a, b, c, a, c, d], o); else I.set([a, b, d, b, c, d], o); tg[k * 2] = tg[k * 2 + 1] = m.tag[k]; o += 6; });
  const geo = new Geo(V, I);
  geo.n = smoothNormals(geo);
  geo.tag = tg; geo.tags = cage.tags;
  void crease;
  return geo;
}
export function smoothNormals(g) {
  const p = g.p, i = g.i, n = new Float64Array(p.length);
  for (let k = 0; k < i.length; k += 3) {
    const a = i[k] * 3, b = i[k + 1] * 3, c = i[k + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const q of [a, b, c]) { n[q] += x; n[q + 1] += y; n[q + 2] += z; }
  }
  const o = new Float32Array(p.length);
  for (let k = 0; k < p.length; k += 3) { const l = Math.hypot(n[k], n[k + 1], n[k + 2]) || 1; o[k] = n[k] / l; o[k + 1] = n[k + 1] / l; o[k + 2] = n[k + 2] / l; }
  return o;
}
// keep only triangles with the given tags / predicate (keeps normals)
export function pick(g, fn) {
  const map = new Int32Array(g.nv).fill(-1), P = [], N = [], I = [], T = [];
  for (let t = 0; t < g.i.length / 3; t++) {
    if (!fn(t, g)) continue;
    for (let q = 0; q < 3; q++) { const v = g.i[t * 3 + q]; if (map[v] < 0) { map[v] = P.length / 3; P.push(g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]); if (g.n) N.push(g.n[v * 3], g.n[v * 3 + 1], g.n[v * 3 + 2]); } I.push(map[v]); }
    if (g.tag) T.push(g.tag[t]);
  }
  const o = new Geo(Float64Array.from(P), Uint32Array.from(I), g.n ? Float32Array.from(N) : null); if (g.tag) { o.tag = Uint8Array.from(T); o.tags = g.tags; } return o;
}
export const byTag = (g, ...names) => { const ids = names.map((n) => g.tags.indexOf(n)); return pick(g, (t) => ids.includes(g.tag[t])); };

// ---- outlines (signed distances in a projection; negative inside) ---------------------------------
// plane: 'side' (x,z), 'top' (x,y), 'front' (y,z). half: +1 / -1 keeps one side of the car (y sign), 0 = both (|y|)
export function outline(pts, plane, { half = 0, where = null } = {}) {
  const d2 = poly2(pts);
  const f = plane === 'side' ? (x, y, z) => d2(x, z) : plane === 'top' ? (x, y) => d2(x, half === 0 ? Math.abs(y) : y * half) : (x, y, z) => d2(half === 0 ? Math.abs(y) : y * half, z);
  const g = (x, y, z) => { if (half && y * half < 0) return 1e3; if (where && !where(x, y, z)) return 1e3; return f(x, y, z); };
  g.plane = plane; return g;
}
export const sdOr = (...l) => (x, y, z) => { let d = 1e9; for (const f of l) d = Math.min(d, f(x, y, z)); return d; };
export const sdAnd = (...l) => (x, y, z) => { let d = -1e9; for (const f of l) d = Math.max(d, f(x, y, z)); return d; };
export const sdNot = (f) => (x, y, z) => -f(x, y, z);
export const sdOff = (f, r) => (x, y, z) => f(x, y, z) - r;

// true distance along the surface: divide by the part of the gradient lying in the tangent plane
function surfDist(f, p, n, v) {
  const x = p[v * 3], y = p[v * 3 + 1], z = p[v * 3 + 2], d = f(x, y, z);
  if (Math.abs(d) > 60) return d;
  const e = 0.25, gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1;
  const c = (gx * n[v * 3] + gy * n[v * 3 + 1] + gz * n[v * 3 + 2]) / l;
  return d / Math.max(0.22, Math.sqrt(Math.max(0, 1 - c * c)));
}

// Cut a surface by f < off. Refines triangles near the cut to `hmin`. Returns Geo with .cut = Uint8 per vertex
export function trim(g, f, { off = 0, hmin = 2.5, along = true } = {}) {
  let p = Array.from(g.p), n = Array.from(g.n), idx = Array.from(g.i), tag = g.tag ? Array.from(g.tag) : null;
  const D = (v) => (along ? surfDist(f, p, n, v) : f(p[v * 3], p[v * 3 + 1], p[v * 3 + 2])) - off;
  let d = []; for (let v = 0; v < p.length / 3; v++) d.push(D(v));
  const len = (a, b) => Math.hypot(p[a * 3] - p[b * 3], p[a * 3 + 1] - p[b * 3 + 1], p[a * 3 + 2] - p[b * 3 + 2]);
  const mk = (a, b, t) => { // new vertex on edge ab at t
    const v = p.length / 3; for (let c = 0; c < 3; c++) p.push(p[a * 3 + c] + (p[b * 3 + c] - p[a * 3 + c]) * t);
    let x = n[a * 3] + (n[b * 3] - n[a * 3]) * t, y = n[a * 3 + 1] + (n[b * 3 + 1] - n[a * 3 + 1]) * t, z = n[a * 3 + 2] + (n[b * 3 + 2] - n[a * 3 + 2]) * t; const l = Math.hypot(x, y, z) || 1; n.push(x / l, y / l, z / l);
    return v;
  };
  // 1. local refinement where the cut runs
  for (let pass = 0; pass < 8; pass++) {
    const mid = new Map(), out = [], tg = []; let did = 0;
    const need = (a, b) => { const L = len(a, b); return L > hmin && (d[a] < 0 !== d[b] < 0 || Math.min(Math.abs(d[a]), Math.abs(d[b])) < L * 0.6); };
    const M = (a, b) => { const k = ek(a, b); let m = mid.get(k); if (m === undefined) { m = mk(a, b, 0.5); d.push(D(m)); mid.set(k, m); } return m; };
    for (let k = 0; k < idx.length; k += 3) {
      const a = idx[k], b = idx[k + 1], c = idx[k + 2], s0 = need(a, b), s1 = need(b, c), s2 = need(c, a), cnt = s0 + s1 + s2, t = tag ? tag[k / 3] : 0;
      const put = (...q) => { for (let j = 0; j < q.length; j += 3) { out.push(q[j], q[j + 1], q[j + 2]); tg.push(t); } };
      if (!cnt) { put(a, b, c); continue; }
      did++;
      if (cnt === 3) { const x = M(a, b), y = M(b, c), z = M(c, a); put(a, x, z, x, b, y, z, y, c, x, y, z); } else if (cnt === 1) { if (s0) { const x = M(a, b); put(a, x, c, x, b, c); } else if (s1) { const x = M(b, c); put(a, b, x, a, x, c); } else { const x = M(c, a); put(a, b, x, x, b, c); } } else if (!s0) { const y = M(b, c), z = M(c, a); put(c, z, y, a, b, y, a, y, z); } else if (!s1) { const x = M(a, b), z = M(c, a); put(a, x, z, x, b, c, x, c, z); } else { const x = M(a, b), y = M(b, c); put(b, y, x, a, x, y, a, y, c); }
    }
    idx = out; if (tag) tag = tg;
    if (!did) break;
  }
  // 2. clip at zero
  const on = new Map(), cutV = new Set(), out = [], tg = [];
  const snap = 0.06;
  const cr = (a, b) => { const k = ek(a, b); let v = on.get(k); if (v === undefined) { let t = d[a] / (d[a] - d[b]); v = mk(a, b, clamp(t, 0, 1)); d.push(0); cutV.add(v); on.set(k, v); } return v; };
  for (let v = 0; v < d.length; v++) if (Math.abs(d[v]) < snap) { d[v] = 0; }
  for (let k = 0; k < idx.length; k += 3) {
    const q = [idx[k], idx[k + 1], idx[k + 2]], s = q.map((v) => (d[v] === 0 ? 0 : d[v] < 0 ? -1 : 1)), t = tag ? tag[k / 3] : 0;
    const neg = s.filter((x) => x < 0).length, posi = s.filter((x) => x > 0).length;
    if (!neg) continue;
    q.forEach((v, j) => { if (s[j] === 0) cutV.add(v); });
    if (!posi) { out.push(...q); tg.push(t); continue; }
    // walk the triangle, emitting the kept polygon
    const P = [];
    for (let j = 0; j < 3; j++) { const a = q[j], b = q[(j + 1) % 3]; if (s[j] <= 0) P.push(a); if ((s[j] < 0 && s[(j + 1) % 3] > 0) || (s[j] > 0 && s[(j + 1) % 3] < 0)) P.push(cr(a, b)); }
    for (let j = 1; j + 1 < P.length; j++) if (P[0] !== P[j] && P[j] !== P[j + 1] && P[0] !== P[j + 1]) { out.push(P[0], P[j], P[j + 1]); tg.push(t); }
  }
  const map = new Map(), PP = [], NN = [], CC = [], I = new Uint32Array(out.length);
  out.forEach((v, k) => { let m = map.get(v); if (m === undefined) { m = PP.length / 3; map.set(v, m); PP.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); NN.push(n[v * 3], n[v * 3 + 1], n[v * 3 + 2]); CC.push(cutV.has(v) ? 1 : 0); } I[k] = m; });
  const o = new Geo(Float64Array.from(PP), I, Float32Array.from(NN)); o.cut = Uint8Array.from(CC); if (tag) { o.tag = Uint8Array.from(tg); o.tags = g.tags; } return o;
}

// boundary loops: directed edges [a, b] owned by one triangle; `only` filters by vertex flag
export function boundary(g, only = null) {
  const seen = new Map(), i = g.i;
  // positions may be split: compare by position
  const key = (v) => `${Math.round(g.p[v * 3] * 200)},${Math.round(g.p[v * 3 + 1] * 200)},${Math.round(g.p[v * 3 + 2] * 200)}`;
  const ids = new Map(), id = new Int32Array(g.nv); for (let v = 0; v < g.nv; v++) { const k = key(v); let q = ids.get(k); if (q === undefined) { q = ids.size; ids.set(k, q); } id[v] = q; }
  for (let k = 0; k < i.length; k += 3) for (let q = 0; q < 3; q++) { const a = i[k + q], b = i[k + ((q + 1) % 3)]; const e = ek(id[a], id[b]); if (seen.has(e)) seen.set(e, null); else seen.set(e, [a, b]); }
  const out = []; for (const e of seen.values()) if (e && (!only || (only[e[0]] && only[e[1]]))) out.push(e);
  return out;
}

// Rolled edge + return flange along the boundary edges of a panel. r = edge radius, depth = flange depth
export function flange(g, edges, { r = 1.6, depth = 12, seg = 4, inward = 0 } = {}) {
  const T = new Map(), ends = new Map();
  for (const [a, b] of edges) {
    const dir = v3.norm([g.p[b * 3] - g.p[a * 3], g.p[b * 3 + 1] - g.p[a * 3 + 1], g.p[b * 3 + 2] - g.p[a * 3 + 2]]);
    for (const v of [a, b]) { const nn = [g.n[v * 3], g.n[v * 3 + 1], g.n[v * 3 + 2]], t = v3.norm(v3.cross(dir, nn)); const o = T.get(v); T.set(v, o ? v3.add(o, t) : t); }
    ends.set(a, b);
  }
  const P = [], N = [], I = [], base = new Map(), rings = seg + 2;
  for (const [v, t0] of T) {
    const nn = [g.n[v * 3], g.n[v * 3 + 1], g.n[v * 3 + 2]]; let t = v3.sub(t0, v3.mul(nn, v3.dot(t0, nn))); const l = v3.len(t), sc = clamp(2 / Math.max(l, 0.9), 1, 1.6) * (l < 1.2 ? 1 : 1); t = v3.norm(t);
    const B = [g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]]; base.set(v, P.length / 3);
    for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); P.push(...v3.add(B, v3.add(v3.mul(t, r * s * sc), v3.mul(nn, -r * (1 - c))))); N.push(...v3.norm(v3.add(v3.mul(nn, c), v3.mul(t, s)))); }
    P.push(...v3.add(B, v3.add(v3.mul(t, r * sc - inward), v3.mul(nn, -r - depth)))); N.push(...t);
  }
  for (const [a, b] of edges) { const A = base.get(a), Bv = base.get(b); for (let k = 0; k + 1 < rings; k++) I.push(A + k, A + k + 1, Bv + k + 1, A + k, Bv + k + 1, Bv + k); }
  return new Geo(Float64Array.from(P), Uint32Array.from(I), Float32Array.from(N));
}

// A finished panel: region f < 0 of surface g, held back by half the shut-line gap, edges rolled in.
export function panel(g, f, { gap = 3.6, r = 1.6, depth = 12, err = 0.12, hmin = 2.5, seg = 4, inward = 0, raw = false } = {}) {
  let t = trim(g, f, { off: -(gap / 2 + r), hmin });
  if (!t.i.length) return t;
  if (raw) return t;
  const cutPos = new Set(); for (let v = 0; v < t.nv; v++) if (t.cut[v]) cutPos.add(posKey(t, v));
  t = simplify(new Geo(t.p, t.i, t.n), err, { normalsWeight: 0.6 });
  const flag = new Uint8Array(t.nv); for (let v = 0; v < t.nv; v++) if (cutPos.has(posKey(t, v))) flag[v] = 1;
  const e = boundary(t, flag);
  return Geo.merge([t, flange(t, e, { r, depth, seg, inward })]);
}
const posKey = (g, v) => `${g.p[v * 3].toFixed(3)},${g.p[v * 3 + 1].toFixed(3)},${g.p[v * 3 + 2].toFixed(3)}`;

// offset a shaded surface along its normals (glass set back, lens thickness …)
export function offsetSurf(g, d) { const p = Float64Array.from(g.p); for (let k = 0; k < p.length; k++) p[k] += g.n[k] * d; const o = new Geo(p, g.i.slice(), g.n.slice()); if (g.cut) o.cut = g.cut; return o; }
// closed skin of thickness t (outer = g, inner = offset, walls along open edges)
export function thicken(g, t) {
  const inn = offsetSurf(g, -t).flip(), e = boundary(g), P = [], N = [], I = [];
  for (const [a, b] of e) { const k = P.length / 3, A = [g.p[a * 3], g.p[a * 3 + 1], g.p[a * 3 + 2]], B = [g.p[b * 3], g.p[b * 3 + 1], g.p[b * 3 + 2]], C = v3.mad(B, [g.n[b * 3], g.n[b * 3 + 1], g.n[b * 3 + 2]], -t), D = v3.mad(A, [g.n[a * 3], g.n[a * 3 + 1], g.n[a * 3 + 2]], -t), nn = v3.norm(v3.cross(v3.sub(D, A), v3.sub(B, A))); P.push(...A, ...D, ...C, ...B); for (let q = 0; q < 4; q++) N.push(...nn); I.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  return Geo.merge([new Geo(g.p, g.i, g.n), inn, new Geo(P, I, N)]);
}
// project a point onto the surface along a direction (nearest hit), used to seat badges, handles …
export function rayHit(g, o, dir) {
  const d = v3.norm(dir); let best = null;
  for (let k = 0; k < g.i.length; k += 3) {
    const A = [0, 1, 2].map((q) => { const v = g.i[k + q] * 3; return [g.p[v], g.p[v + 1], g.p[v + 2]]; });
    const e1 = v3.sub(A[1], A[0]), e2 = v3.sub(A[2], A[0]), h = v3.cross(d, e2), a = v3.dot(e1, h); if (Math.abs(a) < 1e-9) continue;
    const f = 1 / a, s = v3.sub(o, A[0]), u = f * v3.dot(s, h); if (u < -1e-6 || u > 1 + 1e-6) continue;
    const q = v3.cross(s, e1), v = f * v3.dot(d, q); if (v < -1e-6 || u + v > 1 + 1e-6) continue;
    const t = f * v3.dot(e2, q); if (t < 0 || (best && t >= best.t)) continue;
    const nv = [0, 1, 2].map((m) => { const w = g.i[k + m] * 3; return [g.n[w], g.n[w + 1], g.n[w + 2]]; }), w = [1 - u - v, u, v];
    best = { t, p: v3.mad(o, d, t), n: v3.norm(v3.add(v3.add(v3.mul(nv[0], w[0]), v3.mul(nv[1], w[1])), v3.mul(nv[2], w[2]))) };
  }
  return best;
}

// distance to a patch's own boundary (negative inside): lets `panel` follow patch edges as shut lines
export function edgeDist(g, { keep = null } = {}) {
  const e = boundary(g).filter(([a, b]) => !keep || keep([g.p[a * 3], g.p[a * 3 + 1], g.p[a * 3 + 2]], [g.p[b * 3], g.p[b * 3 + 1], g.p[b * 3 + 2]]));
  const n = e.length, A = new Float64Array(n * 6); e.forEach(([a, b], k) => { for (let c = 0; c < 3; c++) { A[k * 6 + c] = g.p[a * 3 + c]; A[k * 6 + 3 + c] = g.p[b * 3 + c] - g.p[a * 3 + c]; } });
  // coarse grid of segments
  const H = 60, cells = new Map(); const key = (i, j, k) => i * 1000003 + j * 1009 + k;
  for (let k = 0; k < n; k++) { const q = [0, 1, 2].map((c) => Math.floor((A[k * 6 + c] + A[k * 6 + 3 + c] / 2) / H)); const id = key(...q); if (!cells.has(id)) cells.set(id, []); cells.get(id).push(k); }
  return (x, y, z) => {
    let best = 58 * 58; const i = Math.floor(x / H), j = Math.floor(y / H), l = Math.floor(z / H);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const L = cells.get(key(i + a, j + b, l + c)); if (!L) continue; for (const k of L) { const q = k * 6, dx = x - A[q], dy = y - A[q + 1], dz = z - A[q + 2], ex = A[q + 3], ey = A[q + 4], ez = A[q + 5], t = clamp((dx * ex + dy * ey + dz * ez) / (ex * ex + ey * ey + ez * ez || 1), 0, 1), u = dx - ex * t, v = dy - ey * t, w = dz - ez * t, d = u * u + v * v + w * w; if (d < best) best = d; } }
    return -Math.sqrt(best);
  };
}
// round wire / bead along the boundary of a trimmed surface (seals, chrome strips)
export function loops(g, only = null) { // ordered boundary loops as point lists
  const e = boundary(g, only), next = new Map(), pos = (v) => [g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]], K = (v) => pos(v).map((q) => q.toFixed(2)).join();
  const start = new Map(); for (const [a, b] of e) { next.set(K(a), [a, b]); start.set(K(b), true); }
  const out = [], used = new Set();
  const heads = e.filter(([a]) => !start.has(K(a))).concat(e);
  for (const [a0] of heads) { let k = K(a0); if (used.has(k)) continue; const L = [], N = []; let closed = false; while (next.has(k) && !used.has(k)) { used.add(k); const [a, b] = next.get(k); L.push(pos(a)); N.push([g.n[a * 3], g.n[a * 3 + 1], g.n[a * 3 + 2]]); k = K(b); if (!next.has(k)) { L.push(pos(b)); N.push([g.n[b * 3], g.n[b * 3 + 1], g.n[b * 3 + 2]]); } } if (L.length > 2) { closed = v3.dist(L[0], L[L.length - 1]) < 12; out.push({ pts: L, nrm: N, closed }); } }
  return out;
}

// ---- fair spline sheets ------------------------------------------------------------------------
// Ironing: move grid points as little as possible (each within its tolerance, mm) so that curvature changes
// evenly along every row and column. Minimises sum (move / tol)^2 + sum (third difference / sigma)^2.
export function fair(rows, { tol = 2, rowTol = {}, colTol = {}, edge = 0.35, creaseRow = {}, creaseCol = {}, sigma = 1, passes = 2 } = {}) {
  const R = rows.length, C = rows[0].length, n = R * C, P0 = rows.flat(); let P = P0.map((p) => p.slice());
  for (let ps = 0; ps < passes; ps++) {
    const A = new Float64Array(n * n), B = new Float64Array(n * 3);
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { let t = Math.min(rowTol[r] ?? tol, colTol[c] ?? tol); if (rowTol[r] !== undefined && colTol[c] === undefined) t = rowTol[r]; if (r === 0 || c === 0 || r === R - 1 || c === C - 1) t = Math.min(t, edge); const i = r * C + c, w = 1 / (t * t); A[i * n + i] += w; for (let q = 0; q < 3; q++) B[i * 3 + q] += w * P0[i][q]; }
    const add = (L, crease) => {
      for (let k = 0; k + 3 < L.length; k++) {
        if (crease[k + 1] !== undefined || crease[k + 2] !== undefined) continue;
        const id = [L[k], L[k + 1], L[k + 2], L[k + 3]], x = [0]; for (let q = 1; q < 4; q++) x.push(x[q - 1] + Math.max(1e-3, v3.dist(P[id[q]], P[id[q - 1]]))); if (x[3] < 6) continue;
        const h = x[3] / 3, f = id.map((_, i) => { let d = 1; for (let j = 0; j < 4; j++) if (j !== i) d *= x[i] - x[j]; return (6 * h * h * h) / d; }), m = Math.max(...f.map(Math.abs)), g = m > 14 ? 14 / m : 1, w = (g * g) / (sigma * sigma);
        for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) A[id[a] * n + id[b]] += w * f[a] * f[b];
      }
    };
    for (let r = 0; r < R; r++) add(Array.from({ length: C }, (_, c) => r * C + c), creaseCol); for (let c = 0; c < C; c++) add(Array.from({ length: R }, (_, r) => r * C + c), creaseRow);
    for (let j = 0; j < n; j++) { // Cholesky
      let d = A[j * n + j]; for (let k = 0; k < j; k++) d -= A[j * n + k] ** 2; d = Math.sqrt(Math.max(d, 1e-12)); A[j * n + j] = d;
      for (let i = j + 1; i < n; i++) { let s = A[i * n + j]; if (s === 0 && j === 0) { continue; } for (let k = 0; k < j; k++) s -= A[i * n + k] * A[j * n + k]; A[i * n + j] = s / d; }
    }
    for (let q = 0; q < 3; q++) { for (let i = 0; i < n; i++) { let s = B[i * 3 + q]; for (let k = 0; k < i; k++) s -= A[i * n + k] * B[k * 3 + q]; B[i * 3 + q] = s / A[i * n + i]; } for (let i = n - 1; i >= 0; i--) { let s = B[i * 3 + q]; for (let k = i + 1; k < n; k++) s -= A[k * n + i] * B[k * 3 + q]; B[i * 3 + q] = s / A[i * n + i]; } }
    P = P.map((_, i) => [B[i * 3], B[i * 3 + 1], B[i * 3 + 2]]);
  }
  return rows.map((r, i) => r.map((_, c) => P[i * C + c]));
}
// C2 cubic through points at parameters t (constant second derivative at the ends); → f(u) = point
function spline3(t, P) {
  const n = t.length, D = P[0].length, M = P.map(() => new Array(D).fill(0)); if (n === 2) return (u) => { const k = (u - t[0]) / (t[1] - t[0]); return P[0].map((v, d) => v + (P[1][d] - v) * k); };
  const h = t.slice(1).map((v, i) => v - t[i]);
  for (let d = 0; d < D; d++) { const a = [], b = [], r = []; for (let i = 1; i < n - 1; i++) { b.push(2 * (h[i - 1] + h[i]) + (i === 1 ? h[0] : 0) + (i === n - 2 ? h[n - 2] : 0)); a.push(h[i]); r.push(6 * ((P[i + 1][d] - P[i][d]) / h[i] - (P[i][d] - P[i - 1][d]) / h[i - 1])); } for (let i = 1; i < b.length; i++) { const w = a[i - 1] / b[i - 1]; b[i] -= w * a[i - 1]; r[i] -= w * r[i - 1]; } for (let i = b.length - 1; i >= 0; i--) { r[i] = (r[i] - (i + 1 < b.length ? a[i] * r[i + 1] : 0)) / b[i]; M[i + 1][d] = r[i]; } M[0][d] = M[1][d]; M[n - 1][d] = M[n - 2][d]; }
  return (u) => { let i = 0; while (i < n - 2 && u > t[i + 1]) i++; const H = h[i], a = (t[i + 1] - u) / H, b = (u - t[i]) / H; return P[i].map((v, d) => a * v + b * P[i + 1][d] + (((a * a * a - a) * M[i][d] + (b * b * b - b) * M[i + 1][d]) * H * H) / 6); };
}
// along one direction: splines between creases, creases rounded over ±w (parameter units)
function creased(t, P, cr) {
  const K = Object.keys(cr).map(Number).filter((k) => k > 0 && k < t.length - 1).sort((a, b) => a - b), cut = [0, ...K, t.length - 1], seg = []; for (let k = 0; k + 1 < cut.length; k++) seg.push(spline3(t.slice(cut[k], cut[k + 1] + 1), P.slice(cut[k], cut[k + 1] + 1)));
  const raw = (u) => { let k = 0; while (k < K.length && u > t[K[k]]) k++; return seg[k](u); };
  return (u) => { for (const k of K) { const w = cr[k]; if (w > 0 && Math.abs(u - t[k]) < w) { const A = raw(t[k] - w), M = P[k], B = raw(t[k] + w), q = (u - t[k] + w) / (2 * w); return A.map((a, d) => (1 - q) ** 2 * a + 2 * q * (1 - q) * M[d] + q * q * B[d]); } } return raw(u); };
}
// Spline surface through a grid of points. creaseRow / creaseCol: { index: rounding half-width in mm }. A first
// row or column on y = 0 is mirrored before fitting, so the sheet is smooth across the centre line.
export function splineSheet(rows, { creaseRow = {}, creaseCol = {}, step = 13, ironing = {}, tag = 'body' } = {}) {
  let G = rows.map((r) => r.map((p) => p.slice())), cR = { ...creaseRow }, cC = { ...creaseCol }, half = false, iron = { ...ironing, rowTol: { ...(ironing.rowTol || {}) }, colTol: { ...(ironing.colTol || {}) } };
  const mir = (p) => [p[0], -p[1], p[2]], shift = (o, n) => Object.fromEntries(Object.entries(o).flatMap(([k, v]) => [[n + Number(k), v], [n - Number(k), v]]));
  if (G[0].every((p) => Math.abs(p[1]) < 1e-6)) { const n = G.length - 1; G = [...G.slice(1).reverse().map((r) => r.map(mir)), ...G]; cR = shift(cR, n); iron.rowTol = shift(iron.rowTol, n); half = true; } else if (G.every((r) => Math.abs(r[0][1]) < 1e-6)) { const n = G[0].length - 1; G = G.map((r) => [...r.slice(1).reverse().map(mir), ...r]); cC = shift(cC, n); iron.colTol = shift(iron.colTol, n); half = true; }
  if (ironing !== false) { const before = G; G = fair(G, { ...iron, creaseRow: cR, creaseCol: cC }); let m = 0; G.forEach((r, i) => r.forEach((p, j) => { m = Math.max(m, v3.dist(p, before[i][j])); })); splineSheet.moved = m; }
  const R = G.length, C = G[0].length, par = (n, m, at) => { const t = new Float64Array(n), L = []; let used = 0; for (let j = 0; j < m; j++) { let s = 0; const q = [0]; for (let i = 1; i < n; i++) { s += v3.dist(at(i, j), at(i - 1, j)); q.push(s); } if (s < 30) continue; used++; L.push(s); for (let i = 0; i < n; i++) t[i] += q[i] / s; } const out = Array.from(t, (v) => v / used); for (let i = 1; i < n; i++) if (out[i] - out[i - 1] < 1e-4) out[i] = out[i - 1] + 1e-4; return { t: out, len: L.reduce((a, b) => a + b, 0) / used }; };
  const U = par(R, C, (i, j) => G[i][j]), V = par(C, R, (i, j) => G[j][i]);
  const widths = (cr, q) => Object.fromEntries(Object.entries(cr).filter(([k]) => k > 0 && k < q.t.length - 1).map(([k, w]) => { k = Number(k); return [k, Math.min(w / q.len, 0.48 * (q.t[k] - q.t[k - 1]), 0.48 * (q.t[k + 1] - q.t[k]))]; })), wR = widths(cR, U), wC = widths(cC, V);
  const samples = (q, wd, gap) => { const s = new Set(q.t); for (let i = 0; i + 1 < q.t.length; i++) { const n = Math.max(1, Math.ceil(gap(i) / step)); for (let k = 1; k < n; k++) s.add(q.t[i] + ((q.t[i + 1] - q.t[i]) * k) / n); } for (const [k, w] of Object.entries(wd)) for (const f of [-1, -0.75, -0.5, -0.25, 0.25, 0.5, 0.75, 1]) s.add(q.t[k] + f * w); const L = [...s].sort((a, b) => a - b); return L.filter((v, i) => i === 0 || v - L[i - 1] > 2e-5 || i === L.length - 1); };
  const su = samples(U, wR, (i) => Math.max(...G[i].map((p, j) => v3.dist(p, G[i + 1][j])))), sv = samples(V, wC, (j) => Math.max(...G.map((r) => v3.dist(r[j], r[j + 1]))));
  const fine = G.map((r) => { const f = creased(V.t, r, wC); return sv.map(f); }), m = sv.length, P = new Float64Array(su.length * m * 3);
  for (let j = 0; j < m; j++) { const f = creased(U.t, fine.map((r) => r[j]), wR); su.forEach((u, i) => { const p = f(u), k = (i * m + j) * 3; P[k] = p[0]; P[k + 1] = half && Math.abs(p[1]) < 1e-6 ? 0 : p[1]; P[k + 2] = p[2]; }); }
  const I = []; let s = 0; for (let i = 0; i + 1 < su.length; i++) for (let j = 0; j + 1 < m; j++) { const a = i * m + j, b = a + 1, c = a + m, d = c + 1, q = (x) => [P[x * 3], P[x * 3 + 1], P[x * 3 + 2]]; I.push(a, b, d, a, d, c); const nn = v3.cross(v3.sub(q(b), q(a)), v3.sub(q(c), q(a))), p = q(a); s += v3.dot(nn, v3.sub(p, [clamp(p[0], 0, 2600), 0, 500])); }
  if (s < 0) for (let k = 0; k < I.length; k += 3) { const t = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = t; }
  const g = new Geo(P, Uint32Array.from(I)); g.n = smoothNormals(g); g.half = half; g.tag = new Uint8Array(I.length / 3); g.tags = [tag]; return g;
}
