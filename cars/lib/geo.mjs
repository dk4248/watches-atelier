// Geometry kernel for the car models (build time, Node). Units: millimetres.
// Vehicle frame: x = rearward from the front axle, y = to the car's right, z = up from the ground.
//
// Geo is an indexed triangle mesh: p = flat positions, i = flat indices, n = flat normals (after
// `shade`). Builders return closed, outward-facing meshes; `shade(deg)` splits hard edges.
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const v3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  mad: (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)],
  dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
};

// ---- matrices (THREE.Matrix4 underneath) ---------------------------------------------------
export const M4 = {
  id: () => new THREE.Matrix4(),
  t: (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z),
  rx: (a) => new THREE.Matrix4().makeRotationX(a),
  ry: (a) => new THREE.Matrix4().makeRotationY(a),
  rz: (a) => new THREE.Matrix4().makeRotationZ(a),
  s: (x, y = x, z = x) => new THREE.Matrix4().makeScale(x, y, z),
  mul: (...m) => m.reduce((a, b) => a.multiply(b), new THREE.Matrix4()),
  // maps local +X to `dir` (local +Z stays as close to `up` as possible), origin at `at`
  axisX: (at, dir, up = [0, 0, 1]) => basis(at, dir, up, 0),
  axisZ: (at, dir, up = [1, 0, 0]) => basis(at, dir, up, 2),
};
function basis(at, dir, up, which) {
  const d = v3.norm(dir);
  let u = v3.sub(up, v3.mul(d, v3.dot(up, d)));
  if (v3.len(u) < 1e-6) u = Math.abs(d[0]) < 0.9 ? v3.sub([1, 0, 0], v3.mul(d, d[0])) : v3.sub([0, 1, 0], v3.mul(d, d[1]));
  u = v3.norm(u);
  const m = new THREE.Matrix4();
  if (which === 0) { // X = d, Z = u, Y = Z × X
    const y = v3.cross(u, d);
    m.set(d[0], y[0], u[0], at[0], d[1], y[1], u[1], at[1], d[2], y[2], u[2], at[2], 0, 0, 0, 1);
  } else { // Z = d, X = u, Y = Z × X
    const y = v3.cross(d, u);
    m.set(u[0], y[0], d[0], at[0], u[1], y[1], d[1], at[1], u[2], y[2], d[2], at[2], 0, 0, 0, 1);
  }
  return m;
}

export class Geo {
  constructor(p = [], i = [], n = null) { this.p = p; this.i = i; this.n = n; }
  get nv() { return this.p.length / 3; }
  get nt() { return this.i.length / 3; }
  clone() { return new Geo(this.p.slice(), this.i.slice(), this.n ? this.n.slice() : null); }

  apply(m) {
    const e = m.elements, p = this.p, out = new Float64Array(p.length);
    for (let k = 0; k < p.length; k += 3) {
      const x = p[k], y = p[k + 1], z = p[k + 2];
      out[k] = e[0] * x + e[4] * y + e[8] * z + e[12];
      out[k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
      out[k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
    }
    const g = new Geo(out, this.i.slice(), null);
    const flip = m.determinant() < 0;
    if (this.n) {
      const nm = new THREE.Matrix3().getNormalMatrix(m).elements, n = this.n, on = new Float32Array(n.length);
      for (let k = 0; k < n.length; k += 3) {
        const x = n[k], y = n[k + 1], z = n[k + 2];
        let a = nm[0] * x + nm[3] * y + nm[6] * z, b = nm[1] * x + nm[4] * y + nm[7] * z, c = nm[2] * x + nm[5] * y + nm[8] * z;
        const l = Math.hypot(a, b, c) || 1;
        on[k] = a / l; on[k + 1] = b / l; on[k + 2] = c / l;
      }
      g.n = on;
    }
    if (flip) g.flipWinding();
    return g;
  }
  at(x, y = 0, z = 0) { return this.apply(M4.t(x, y, z)); }
  rx(a) { return this.apply(M4.rx(a)); }
  ry(a) { return this.apply(M4.ry(a)); }
  rz(a) { return this.apply(M4.rz(a)); }
  scale(x, y, z) { return this.apply(M4.s(x, y, z)); }
  mirrorY() { return this.apply(M4.s(1, -1, 1)); }
  flipWinding() { const i = this.i; for (let k = 0; k < i.length; k += 3) { const t = i[k + 1]; i[k + 1] = i[k + 2]; i[k + 2] = t; } return this; }
  // flip the surface inside out
  flip() { const g = this.clone(); g.flipWinding(); if (g.n) for (let k = 0; k < g.n.length; k++) g.n[k] = -g.n[k]; return g; }

  static merge(list) {
    list = list.flat(Infinity).filter((g) => g && g.i.length);
    let np = 0, ni = 0;
    const withN = list.every((g) => g.n);
    for (const g of list) { np += g.p.length; ni += g.i.length; }
    const p = new Float64Array(np), i = new Uint32Array(ni), n = withN ? new Float32Array(np) : null;
    let a = 0, b = 0;
    for (const g of list) {
      p.set(g.p, a);
      if (n) n.set(g.n, a);
      const base = a / 3;
      for (let k = 0; k < g.i.length; k++) i[b + k] = g.i[k] + base;
      a += g.p.length; b += g.i.length;
    }
    return new Geo(p, i, n);
  }

  bbox() {
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity], p = this.p;
    for (let k = 0; k < p.length; k += 3) for (let c = 0; c < 3; c++) { const v = p[k + c]; if (v < min[c]) min[c] = v; if (v > max[c]) max[c] = v; }
    return { min, max, size: v3.sub(max, min), center: v3.mul(v3.add(min, max), 0.5) };
  }

  // merge vertices closer than eps; drops degenerate triangles
  weld(eps = 1e-3) {
    const p = this.p, n = this.nv, map = new Int32Array(n), cells = new Map(), inv = 1 / eps;
    const out = [];
    for (let v = 0; v < n; v++) {
      const x = p[v * 3], y = p[v * 3 + 1], z = p[v * 3 + 2];
      const cx = Math.round(x * inv), cy = Math.round(y * inv), cz = Math.round(z * inv);
      const key = (cx * 73856093) ^ (cy * 19349663) ^ (cz * 83492791);
      let list = cells.get(key), found = -1;
      if (list) for (const q of list) if (Math.abs(out[q * 3] - x) <= eps && Math.abs(out[q * 3 + 1] - y) <= eps && Math.abs(out[q * 3 + 2] - z) <= eps) { found = q; break; }
      if (found < 0) { found = out.length / 3; out.push(x, y, z); if (list) list.push(found); else cells.set(key, [found]); }
      map[v] = found;
    }
    const idx = [];
    for (let k = 0; k < this.i.length; k += 3) {
      const a = map[this.i[k]], b = map[this.i[k + 1]], c = map[this.i[k + 2]];
      if (a !== b && b !== c && a !== c) idx.push(a, b, c);
    }
    return new Geo(out, idx);
  }

  // vertex normals; edges sharper than `deg` stay hard (vertices are split there)
  shade(deg = 32) {
    const g = this.weld(1e-3), p = g.p, idx = g.i, nt = g.nt, cosT = Math.cos(deg * DEG);
    const fn = new Float64Array(nt * 3), ang = new Float64Array(nt * 3);
    const count = new Int32Array(g.nv + 1);
    for (let t = 0; t < nt; t++) {
      const a = idx[t * 3] * 3, b = idx[t * 3 + 1] * 3, c = idx[t * 3 + 2] * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
      const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
      const wx = p[c] - p[b], wy = p[c + 1] - p[b + 1], wz = p[c + 2] - p[b + 2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      fn[t * 3] = nx / l; fn[t * 3 + 1] = ny / l; fn[t * 3 + 2] = nz / l;
      const lu = Math.hypot(ux, uy, uz) || 1, lv = Math.hypot(vx, vy, vz) || 1, lw = Math.hypot(wx, wy, wz) || 1;
      ang[t * 3] = Math.acos(clamp((ux * vx + uy * vy + uz * vz) / (lu * lv), -1, 1));
      ang[t * 3 + 1] = Math.acos(clamp(-(ux * wx + uy * wy + uz * wz) / (lu * lw), -1, 1));
      ang[t * 3 + 2] = Math.PI - ang[t * 3] - ang[t * 3 + 1];
      count[idx[t * 3] + 1]++; count[idx[t * 3 + 1] + 1]++; count[idx[t * 3 + 2] + 1]++;
    }
    for (let v = 0; v < g.nv; v++) count[v + 1] += count[v];
    const fill = count.slice(), adj = new Int32Array(idx.length);
    for (let k = 0; k < idx.length; k++) adj[fill[idx[k]]++] = k;
    const outP = [], outN = [], outI = new Uint32Array(idx.length);
    for (let v = 0; v < g.nv; v++) {
      const s = count[v], e = count[v + 1], made = [];
      for (let q = s; q < e; q++) {
        const corner = adj[q], t = (corner / 3) | 0;
        const fx = fn[t * 3], fy = fn[t * 3 + 1], fz = fn[t * 3 + 2];
        let nx = 0, ny = 0, nz = 0;
        for (let r = s; r < e; r++) {
          const c2 = adj[r], u = (c2 / 3) | 0;
          if (fx * fn[u * 3] + fy * fn[u * 3 + 1] + fz * fn[u * 3 + 2] < cosT) continue;
          const w = ang[c2];
          nx += fn[u * 3] * w; ny += fn[u * 3 + 1] * w; nz += fn[u * 3 + 2] * w;
        }
        const l = Math.hypot(nx, ny, nz) || 1;
        nx /= l; ny /= l; nz /= l;
        let id = -1;
        for (const m of made) if (outN[m * 3] * nx + outN[m * 3 + 1] * ny + outN[m * 3 + 2] * nz > 0.9995) { id = m; break; }
        if (id < 0) { id = outP.length / 3; outP.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); outN.push(nx, ny, nz); made.push(id); }
        outI[corner] = id;
      }
    }
    return new Geo(Float64Array.from(outP), outI, Float32Array.from(outN));
  }

  // split long edges until every edge is shorter than maxEdge (keeps normals if present)
  refine(maxEdge) {
    let g = this;
    for (let pass = 0; pass < 12; pass++) {
      const p = Array.from(g.p), n = g.n ? Array.from(g.n) : null, idx = g.i, mid = new Map(), out = [];
      let split = 0;
      const L2 = maxEdge * maxEdge;
      const len2 = (a, b) => (p[a * 3] - p[b * 3]) ** 2 + (p[a * 3 + 1] - p[b * 3 + 1]) ** 2 + (p[a * 3 + 2] - p[b * 3 + 2]) ** 2;
      // edges must be judged by position so that split vertices at hard edges stay in step
      const getMid = (a, b) => {
        const key = a < b ? a * 4294967296 + b : b * 4294967296 + a;
        let m = mid.get(key);
        if (m === undefined) {
          m = p.length / 3;
          p.push((p[a * 3] + p[b * 3]) / 2, (p[a * 3 + 1] + p[b * 3 + 1]) / 2, (p[a * 3 + 2] + p[b * 3 + 2]) / 2);
          if (n) { const x = n[a * 3] + n[b * 3], y = n[a * 3 + 1] + n[b * 3 + 1], z = n[a * 3 + 2] + n[b * 3 + 2], l = Math.hypot(x, y, z) || 1; n.push(x / l, y / l, z / l); }
          mid.set(key, m);
        }
        return m;
      };
      for (let k = 0; k < idx.length; k += 3) {
        const a = idx[k], b = idx[k + 1], c = idx[k + 2];
        const s0 = len2(a, b) > L2, s1 = len2(b, c) > L2, s2 = len2(c, a) > L2;
        const cnt = s0 + s1 + s2;
        if (!cnt) { out.push(a, b, c); continue; }
        split++;
        if (cnt === 3) { const x = getMid(a, b), y = getMid(b, c), z = getMid(c, a); out.push(a, x, z, x, b, y, z, y, c, x, y, z); }
        else if (cnt === 1) {
          if (s0) { const x = getMid(a, b); out.push(a, x, c, x, b, c); }
          else if (s1) { const x = getMid(b, c); out.push(a, b, x, a, x, c); }
          else { const x = getMid(c, a); out.push(a, b, x, x, b, c); }
        } else if (!s0) { const y = getMid(b, c), z = getMid(c, a); out.push(c, z, y, a, b, y, a, y, z); }
        else if (!s1) { const x = getMid(a, b), z = getMid(c, a); out.push(a, x, z, x, b, c, x, c, z); }
        else { const x = getMid(a, b), y = getMid(b, c); out.push(b, y, x, a, x, y, a, y, c); }
      }
      g = new Geo(p, out, n);
      if (!split) break;
    }
    return g;
  }

  // signed volume (sanity checks: positive = outward-facing)
  volume() {
    let v = 0; const p = this.p, i = this.i;
    for (let k = 0; k < i.length; k += 3) {
      const a = i[k] * 3, b = i[k + 1] * 3, c = i[k + 2] * 3;
      v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c]);
    }
    return v / 6;
  }
}

export const merge = (...g) => Geo.merge(g);
// copies of g turned about the X axis (origin on the axis)
export const polarX = (g, n, a0 = 0) => Geo.merge(Array.from({ length: n }, (_, k) => g.rx(a0 + (k * TAU) / n)));
export const polarY = (g, n, a0 = 0) => Geo.merge(Array.from({ length: n }, (_, k) => g.ry(a0 + (k * TAU) / n)));
export const polarZ = (g, n, a0 = 0) => Geo.merge(Array.from({ length: n }, (_, k) => g.rz(a0 + (k * TAU) / n)));
export const symY = (g) => Geo.merge([g, g.mirrorY()]);

// ---- 2D helpers ------------------------------------------------------------------------------
export const poly = {
  circle: (r, n = 48, cx = 0, cy = 0, a0 = 0) => Array.from({ length: n }, (_, k) => [cx + r * Math.cos(a0 + (k * TAU) / n), cy + r * Math.sin(a0 + (k * TAU) / n)]),
  rect: (w, h, r = 0, seg = 6, cx = 0, cy = 0) => {
    if (!r) return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]];
    const out = [], c = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]];
    for (const [x, y, a] of c) for (let k = 0; k <= seg; k++) { const t = (a + (90 * k) / seg) * DEG; out.push([cx + x + r * Math.cos(t), cy + y + r * Math.sin(t)]); }
    return out;
  },
  // polygon with every corner rounded (r may be an array, one per corner)
  round: (pts, r, seg = 6) => {
    const out = [], n = pts.length;
    for (let k = 0; k < n; k++) {
      const a = pts[(k + n - 1) % n], b = pts[k], c = pts[(k + 1) % n], rr = Array.isArray(r) ? r[k] : r;
      const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
      const cos = clamp((u[0] * v[0] + u[1] * v[1]) / (lu * lv), -1, 1), half = Math.acos(cos) / 2;
      if (!rr || half > Math.PI / 2 - 0.01) { out.push(b); continue; }
      const d = Math.min(rr / Math.tan(half), lu * 0.499, lv * 0.499), r2 = d * Math.tan(half);
      const p0 = [b[0] + (u[0] / lu) * d, b[1] + (u[1] / lu) * d], p1 = [b[0] + (v[0] / lv) * d, b[1] + (v[1] / lv) * d];
      const bis = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], lb = Math.hypot(...bis), cd = r2 / Math.sin(half);
      const ctr = [b[0] + (bis[0] / lb) * cd, b[1] + (bis[1] / lb) * cd];
      let a0 = Math.atan2(p0[1] - ctr[1], p0[0] - ctr[0]), a1 = Math.atan2(p1[1] - ctr[1], p1[0] - ctr[0]);
      let da = a1 - a0; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
      for (let s = 0; s <= seg; s++) { const t = a0 + (da * s) / seg; out.push([ctr[0] + r2 * Math.cos(t), ctr[1] + r2 * Math.sin(t)]); }
    }
    return out;
  },
  area: (pts) => { let a = 0; for (let k = 0; k < pts.length; k++) { const p = pts[k], q = pts[(k + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; },
  ccw: (pts) => (poly.area(pts) < 0 ? pts.slice().reverse() : pts),
  // outer convex-ish hull of circles joined by tangents (belt / link outline): [[x,y,r],…]
  hullOfCircles: (cs, seg = 24) => {
    const pts = cs.flatMap(([x, y, r]) => poly.circle(r, seg * 2, x, y));
    return convexHull(pts);
  },
};
export function convexHull(pts) {
  const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of s.reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

// ---- primitives ------------------------------------------------------------------------------
// solid / tube of revolution about the X axis; profile = closed loop of [x, r] (r >= 0)
export function revolve(profile, seg = 64, { a0 = 0, a1 = TAU } = {}) {
  const full = Math.abs(a1 - a0 - TAU) < 1e-9;
  let pr = profile;
  // orientation: closed profile must run so that faces look outward
  let area = 0;
  for (let k = 0; k < pr.length; k++) { const p = pr[k], q = pr[(k + 1) % pr.length]; area += p[0] * q[1] - q[0] * p[1]; }
  if (area > 0) pr = pr.slice().reverse();
  const n = pr.length, m = full ? seg : seg + 1, p = [], idx = [];
  for (let s = 0; s < m; s++) {
    const a = a0 + ((a1 - a0) * s) / seg, c = Math.cos(a), t = Math.sin(a);
    for (const [x, r] of pr) p.push(x, r * c, r * t);
  }
  for (let s = 0; s < seg; s++) {
    const s2 = full ? (s + 1) % seg : s + 1;
    for (let k = 0; k < n; k++) {
      const k2 = (k + 1) % n, a = s * n + k, b = s * n + k2, c = s2 * n + k2, d = s2 * n + k;
      const ra = pr[k][1], rb = pr[k2][1];
      if (ra < 1e-9 && rb < 1e-9) continue;
      if (rb >= 1e-9) idx.push(a, b, c);
      if (ra >= 1e-9) idx.push(a, c, d);
    }
  }
  const g = new Geo(p, idx);
  if (!full) { // caps
    const tri = triangulate(pr.map(([x, r]) => [x, r]));
    const last = (m - 1) * n;
    for (let k = 0; k < tri.length; k += 3) { idx.push(tri[k], tri[k + 1], tri[k + 2]); idx.push(last + tri[k + 2], last + tri[k + 1], last + tri[k]); }
  }
  const w = g.weld(1e-5);
  return w.volume() < 0 ? w.flipWinding() : w;
}
// closed profile for a stepped shaft along X: [[x0, r0], [x1, r1], …] = segments [xStart, xEnd, radius, chamfer]
export function shaft(steps, { bore = 0, seg = 48 } = {}) {
  const pr = [];
  for (const [x0, x1, r, c = 0] of steps) {
    if (c) pr.push([x0, r - c], [x0 + c, r], [x1 - c, r], [x1, r - c]); else pr.push([x0, r], [x1, r]);
  }
  const xs = steps[0][0], xe = steps[steps.length - 1][1];
  pr.push([xe, bore], [xs, bore]);
  return revolve(pr, seg);
}
// disc/cylinder along X from x0 to x1
export function cylX(r, x0, x1, { bore = 0, c = 0, seg = 48 } = {}) { return shaft([[x0, x1, r, c]], { bore, seg }); }
// cylinder between two points
export function rod(a, b, r, { bore = 0, c = 0, seg = 24, r2 = null } = {}) {
  const L = v3.dist(a, b);
  const g = r2 === null ? cylX(r, 0, L, { bore, c, seg }) : revolve([[0, r], [L, r2], [L, bore], [0, bore]], seg);
  return g.apply(M4.axisX(a, v3.sub(b, a)));
}

export function box(cx, cy, cz, sx, sy, sz, bevel = 0) {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;
  if (!bevel) {
    const p = []; for (const x of [-hx, hx]) for (const y of [-hy, hy]) for (const z of [-hz, hz]) p.push(cx + x, cy + y, cz + z);
    return new Geo(p, [0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3]);
  }
  const b = Math.min(bevel, hx, hy, hz) * 0.999;
  const pts = [];
  for (const sxs of [-1, 1]) for (const sys of [-1, 1]) for (const szs of [-1, 1]) {
    pts.push([cx + sxs * hx, cy + sys * (hy - b), cz + szs * (hz - b)], [cx + sxs * (hx - b), cy + sys * hy, cz + szs * (hz - b)], [cx + sxs * (hx - b), cy + sys * (hy - b), cz + szs * hz]);
  }
  return hull3(pts);
}

// convex hull (gift of O(n^2) simplicity; fine for a few hundred points)
export function hull3(pts) {
  const P = pts, n = P.length, eps = 1e-7;
  const sub = v3.sub, cross = v3.cross, dot = v3.dot;
  let a = 0, b = -1, c = -1, d = -1;
  for (let k = 1; k < n; k++) if (v3.dist(P[k], P[a]) > eps) { b = k; break; }
  for (let k = 1; k < n; k++) if (v3.len(cross(sub(P[b], P[a]), sub(P[k], P[a]))) > eps) { c = k; break; }
  const nn = cross(sub(P[b], P[a]), sub(P[c], P[a]));
  for (let k = 1; k < n; k++) if (Math.abs(dot(nn, sub(P[k], P[a]))) > eps) { d = k; break; }
  let faces = [];
  const mk = (i, j, k) => { const nr = v3.norm(cross(sub(P[j], P[i]), sub(P[k], P[i]))); return { v: [i, j, k], n: nr, d: dot(nr, P[i]) }; };
  const ctr = v3.mul([a, b, c, d].reduce((s, k) => v3.add(s, P[k]), [0, 0, 0]), 0.25);
  const addF = (i, j, k) => { let f = mk(i, j, k); if (dot(f.n, ctr) - f.d > 0) f = mk(i, k, j); faces.push(f); };
  addF(a, b, c); addF(a, b, d); addF(a, c, d); addF(b, c, d);
  for (let k = 0; k < n; k++) {
    const vis = faces.filter((f) => dot(f.n, P[k]) - f.d > 1e-6);
    if (!vis.length) continue;
    const edges = new Map();
    for (const f of vis) for (let e = 0; e < 3; e++) { const i = f.v[e], j = f.v[(e + 1) % 3]; const r = `${j}_${i}`; if (edges.has(r)) edges.delete(r); else edges.set(`${i}_${j}`, [i, j]); }
    faces = faces.filter((f) => !vis.includes(f));
    for (const [i, j] of edges.values()) faces.push(mk(i, j, k));
  }
  const g = new Geo(P.flat(), faces.flatMap((f) => f.v)).weld(1e-6);
  return g.volume() < 0 ? g.flipWinding() : g;
}

// ear clipping via three's earcut; pts/holes in 2D. Returns indices into the concatenated list.
export function triangulate(outer, holes = []) {
  const V = (l) => l.map(([x, y]) => new THREE.Vector2(x, y));
  return THREE.ShapeUtils.triangulateShape(V(outer), holes.map(V)).flat();
}

// Extrude a 2D polygon (in the XY plane) along +Z from 0 to h; optional edge bevel on both ends.
export function extrude(outer, h, { holes = [], bevel = 0, bevelSeg = 1, bevelBottom = true } = {}) {
  outer = poly.ccw(outer); holes = holes.map((q) => poly.ccw(q).slice().reverse());
  const loops = [outer, ...holes];
  const levels = []; // [z, inset]
  if (bevel) {
    if (bevelBottom) for (let k = 0; k <= bevelSeg; k++) { const t = (k / bevelSeg) * Math.PI / 2; levels.push([bevel * (1 - Math.cos(t)) * 1, bevel * (1 - Math.sin(t))]); }
    else levels.push([0, 0]);
    for (let k = 0; k <= bevelSeg; k++) { const t = (k / bevelSeg) * Math.PI / 2; levels.push([h - bevel * (1 - Math.sin(t)), bevel * (1 - Math.cos(t))]); }
  } else levels.push([0, 0], [h, 0]);
  const p = [], idx = [];
  const starts = [];
  const offs = loops.map((l) => offsets(l));
  for (const [z, ins] of levels) {
    starts.push(p.length / 3);
    loops.forEach((l, q) => l.forEach((pt, k) => p.push(pt[0] + offs[q][k][0] * ins, pt[1] + offs[q][k][1] * ins, z)));
  }
  for (let L = 0; L + 1 < levels.length; L++) {
    let base = 0;
    for (const l of loops) {
      const n = l.length;
      for (let k = 0; k < n; k++) { const k2 = (k + 1) % n, a = starts[L] + base + k, b = starts[L] + base + k2, c = starts[L + 1] + base + k2, d = starts[L + 1] + base + k; idx.push(a, b, c, a, c, d); }
      base += n;
    }
  }
  const capPts = (L) => { let base = starts[L]; return loops.map((l) => { const r = l.map((_, k) => [p[(base + k) * 3], p[(base + k) * 3 + 1]]); base += l.length; return r; }); };
  const cb = capPts(0), ct = capPts(levels.length - 1);
  const tb = triangulate(cb[0], cb.slice(1)), tt = triangulate(ct[0], ct.slice(1));
  for (let k = 0; k < tb.length; k += 3) idx.push(starts[0] + tb[k + 2], starts[0] + tb[k + 1], starts[0] + tb[k]);
  const top = starts[levels.length - 1];
  for (let k = 0; k < tt.length; k += 3) idx.push(top + tt[k], top + tt[k + 1], top + tt[k + 2]);
  return new Geo(p, idx);
}
// inward unit-ish offset directions for a CCW outer loop (CW holes work too)
function offsets(l) {
  const n = l.length;
  return l.map((b, k) => {
    const a = l[(k + n - 1) % n], c = l[(k + 1) % n];
    const u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]];
    const lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1;
    const n1 = [-u[1] / lu, u[0] / lu], n2 = [-v[1] / lv, v[0] / lv];
    const s = [n1[0] + n2[0], n1[1] + n2[1]], d = 1 + n1[0] * n2[0] + n1[1] * n2[1];
    const m = Math.min(1 / Math.max(d, 0.25), 3);
    return [s[0] * m, s[1] * m];
  });
}

// ---- curves ----------------------------------------------------------------------------------
// centripetal Catmull-Rom through 3D (or 2D) points
export function spline(pts, n = 64, closed = false) {
  const dim = pts[0].length, P = pts.map((q) => (dim === 2 ? [q[0], q[1], 0] : q));
  const c = new THREE.CatmullRomCurve3(P.map((q) => new THREE.Vector3(...q)), closed, 'centripetal');
  const m = closed ? n : n - 1;
  return Array.from({ length: n }, (_, k) => { const q = c.getPointAt(Math.min(1, k / m)); return dim === 2 ? [q.x, q.y] : [q.x, q.y, q.z]; });
}
// polyline with rounded corners (pipes): radius r at every inner point
export function filletPath(pts, r, seg = 8) {
  const out = [pts[0]];
  for (let k = 1; k < pts.length - 1; k++) {
    const a = pts[k - 1], b = pts[k], c = pts[k + 1], rr = Array.isArray(r) ? r[k - 1] : r;
    const u = v3.sub(a, b), v = v3.sub(c, b), lu = v3.len(u), lv = v3.len(v), un = v3.mul(u, 1 / lu), vn = v3.mul(v, 1 / lv);
    const half = Math.acos(clamp(v3.dot(un, vn), -1, 1)) / 2;
    if (half > Math.PI / 2 - 0.02 || !rr) { out.push(b); continue; }
    const d = Math.min(rr / Math.tan(half), lu * 0.49, lv * 0.49);
    const p0 = v3.mad(b, un, d), p1 = v3.mad(b, vn, d);
    // circular arc through p0, p1 tangent to both legs
    const r2 = d * Math.tan(half), bis = v3.norm(v3.add(un, vn)), ctr = v3.mad(b, bis, r2 / Math.sin(half));
    const e0 = v3.norm(v3.sub(p0, ctr)), e1 = v3.norm(v3.sub(p1, ctr)), ang = Math.acos(clamp(v3.dot(e0, e1), -1, 1));
    for (let s = 0; s <= seg; s++) {
      const t = s / seg, sa = Math.sin(ang) || 1, w0 = Math.sin((1 - t) * ang) / sa, w1 = Math.sin(t * ang) / sa;
      out.push(v3.mad(ctr, v3.add(v3.mul(e0, w0), v3.mul(e1, w1)), r2));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// Sweep a radius (number or fn(t)) or a 2D profile along a polyline with a rotation-minimising frame.
// opts: seg (round section), closed, caps, inner (hollow pipe wall inner radius), up (initial normal), profile
export function sweep(path, radius, { seg = 20, closed = false, caps = true, up = null, profile = null, scale = null, twist = 0 } = {}) {
  const n = path.length, T = [];
  for (let k = 0; k < n; k++) {
    const a = closed ? path[(k + n - 1) % n] : path[Math.max(0, k - 1)], b = closed ? path[(k + 1) % n] : path[Math.min(n - 1, k + 1)];
    T.push(v3.norm(v3.sub(b, a)));
  }
  let N = up ? v3.norm(v3.sub(up, v3.mul(T[0], v3.dot(up, T[0])))) : v3.norm(v3.cross(T[0], Math.abs(T[0][2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
  const frames = [N];
  for (let k = 1; k < n; k++) { // double reflection
    const v1 = v3.sub(path[k], path[k - 1]), c1 = v3.dot(v1, v1) || 1;
    const rL = v3.sub(N, v3.mul(v1, (2 / c1) * v3.dot(v1, N))), tL = v3.sub(T[k - 1], v3.mul(v1, (2 / c1) * v3.dot(v1, T[k - 1])));
    const v2 = v3.sub(T[k], tL), c2 = v3.dot(v2, v2) || 1;
    N = c2 < 1e-12 ? rL : v3.norm(v3.sub(rL, v3.mul(v2, (2 / c2) * v3.dot(v2, rL))));
    frames.push(N);
  }
  let corr = 0;
  if (closed) { // distribute the closure twist
    const v1 = v3.sub(path[0], path[n - 1]), c1 = v3.dot(v1, v1) || 1;
    const rL = v3.sub(N, v3.mul(v1, (2 / c1) * v3.dot(v1, N))), tL = v3.sub(T[n - 1], v3.mul(v1, (2 / c1) * v3.dot(v1, T[n - 1])));
    const v2 = v3.sub(T[0], tL), c2 = v3.dot(v2, v2) || 1, e = c2 < 1e-12 ? rL : v3.norm(v3.sub(rL, v3.mul(v2, (2 / c2) * v3.dot(v2, rL))));
    corr = Math.atan2(v3.dot(v3.cross(e, frames[0]), T[0]), v3.dot(e, frames[0]));
  }
  const prof = profile ? poly.ccw(profile) : poly.circle(1, seg), m = prof.length, p = [], idx = [];
  for (let k = 0; k < n; k++) {
    const t = n > 1 ? k / (closed ? n : n - 1) : 0;
    let u = frames[k], w = v3.cross(T[k], u);
    const a = twist * t + corr * t;
    if (a) { const c = Math.cos(a), s = Math.sin(a); const u2 = v3.add(v3.mul(u, c), v3.mul(w, s)); w = v3.sub(v3.mul(w, c), v3.mul(u, s)); u = u2; }
    const r = profile ? (scale ? scale(t) : 1) : typeof radius === 'function' ? radius(t) : radius;
    for (const [a1, b1] of prof) p.push(path[k][0] + (u[0] * a1 + w[0] * b1) * r, path[k][1] + (u[1] * a1 + w[1] * b1) * r, path[k][2] + (u[2] * a1 + w[2] * b1) * r);
  }
  const rings = closed ? n : n - 1;
  for (let k = 0; k < rings; k++) {
    const k2 = (k + 1) % n;
    for (let s = 0; s < m; s++) { const s2 = (s + 1) % m, a = k * m + s, b = k * m + s2, c = k2 * m + s2, d = k2 * m + s; idx.push(a, b, c, a, c, d); }
  }
  if (!closed && caps) {
    const tri = triangulate(prof), L = (n - 1) * m;
    for (let k = 0; k < tri.length; k += 3) { idx.push(tri[k + 2], tri[k + 1], tri[k]); idx.push(L + tri[k], L + tri[k + 1], L + tri[k + 2]); }
  }
  return new Geo(p, idx);
}
export const tube = (pts, r, opt = {}) => sweep(pts, r, opt);

export function sphere(r, c = [0, 0, 0], seg = 32) {
  const pr = []; const n = Math.ceil(seg / 2);
  for (let k = 0; k <= n; k++) { const a = Math.PI * (k / n); pr.push([-r * Math.cos(a), r * Math.sin(a)]); }
  return revolve(pr, seg).at(...c);
}
export function torusX(R, r, x = 0, seg = 64, seg2 = 16) { // ring around the X axis
  return revolve(poly.circle(r, seg2, x, R), seg);
}

// ---- machine elements ------------------------------------------------------------------------
// Hex-head / socket-head bolt along +X (head at x<0 side, seat plane at x = 0)
export function bolt(d, len, { head = 'hex', washer = 0 } = {}) {
  const parts = [];
  if (head === 'hex') {
    const s = d * 1.6, h = d * 0.65, hexP = poly.circle(s / Math.sqrt(3), 6);
    parts.push(extrude(hexP, h, { bevel: d * 0.07 }).apply(M4.mul(M4.ry(-Math.PI / 2))));
    parts.push(cylX(d * 1.05, -d * 0.12, 0, { seg: 24 }));
  } else {
    const h = d, R = d * 0.75, k = d * 0.42;
    parts.push(extrude(poly.circle(R, 24), h, { holes: [], bevel: d * 0.06 }).apply(M4.ry(-Math.PI / 2)));
    // socket: a dark hex plug drawn slightly proud reads as the recess
    parts.push(extrude(poly.circle(k, 6), 0.05).apply(M4.mul(M4.t(-h, 0, 0), M4.ry(-Math.PI / 2))));
  }
  if (washer) parts.push(cylX(washer / 2, -d * 0.14, 0, { seg: 28 }));
  if (len > 0) parts.push(cylX(d / 2, 0, len, { seg: 16, c: d * 0.08 }));
  return Geo.merge(parts);
}

// Involute gear about the X axis, face from x = 0 to w. m = transverse module.
export function gear({ z, m, w, helix = 0, bore = 0, pa = 20, web = 0, hub = 0, hubW = 0, addendum = 1, dedendum = 1.25, chamfer = 0, internal = false, rim = 0, steps = 0, holes = 0, holeR = 0 }) {
  const a = pa * DEG, rp = (z * m) / 2, rb = rp * Math.cos(a);
  const ra = internal ? rp - m * addendum : rp + m * addendum, rf = internal ? rp + m * dedendum : rp - m * dedendum;
  const inv = (x) => Math.tan(x) - x;
  const half = Math.PI / (2 * z) * 0.985; // tiny backlash
  const flank = (r) => { const c = Math.acos(clamp(rb / Math.max(r, rb), -1, 1)); return half + inv(a) - inv(c); }; // half tooth angle at r (external)
  const prof = [];
  const N = 6;
  for (let t = 0; t < z; t++) {
    const c = (t * TAU) / z;
    const pts = [];
    if (!internal) {
      const r0 = Math.max(rf, rb);
      pts.push([rf, -Math.min(flank(r0) + (r0 > rf ? 0.12 / z : 0), Math.PI / z * 0.98)]);
      for (let k = 0; k <= N; k++) { const r = lerp(r0, ra, k / N); pts.push([r, -flank(r)]); }
      for (let k = N; k >= 0; k--) { const r = lerp(r0, ra, k / N); pts.push([r, flank(r)]); }
      pts.push([rf, Math.min(flank(r0) + (r0 > rf ? 0.12 / z : 0), Math.PI / z * 0.98)]);
    } else { // ring gear: teeth point inward; tooth = complement of the external space
      const sp = (r) => Math.PI / z - (half + inv(a) - inv(Math.acos(clamp(rb / Math.max(r, rb), -1, 1))));
      for (let k = 0; k <= N; k++) { const r = lerp(rf, ra, k / N); pts.push([r, -clamp(sp(r), 0.0005, Math.PI / z)]); }
      for (let k = N; k >= 0; k--) { const r = lerp(rf, ra, k / N); pts.push([r, clamp(sp(r), 0.0005, Math.PI / z)]); }
    }
    for (const [r, da] of pts) prof.push([r * Math.cos(c + da), r * Math.sin(c + da)]);
  }
  const tw = helix ? (Math.tan(helix * DEG) * w) / rp : 0, S = steps || (helix ? Math.max(4, Math.ceil(Math.abs(tw) / (4 * DEG))) : 1);
  // body: teeth shell from x=0..w with bore (or web)
  const n = prof.length, p = [], idx = [];
  const inner = internal ? poly.circle(rf + (rim || m * 2.5), Math.max(48, z), 0, 0) : poly.circle(Math.max(bore, 0.01), 48);
  for (let k = 0; k <= S; k++) { const x = (w * k) / S, r = (tw * k) / S - tw / 2, c = Math.cos(r), s = Math.sin(r); for (const [y, q] of prof) p.push(x, y * c - q * s, y * s + q * c); }
  for (let k = 0; k < S; k++) for (let j = 0; j < n; j++) { const j2 = (j + 1) % n, A = k * n + j, B = k * n + j2, C = (k + 1) * n + j2, D = (k + 1) * n + j; idx.push(A, B, C, A, C, D); }
  const side = new Geo(p, idx);
  const caps = [];
  for (const k of [0, S]) {
    const r = (tw * k) / S - tw / 2, c = Math.cos(r), s = Math.sin(r), ring = prof.map(([y, q]) => [y * c - q * s, y * s + q * c]);
    const outer = internal ? inner : ring, hole = internal ? ring : inner;
    const o = poly.ccw(outer), h = poly.ccw(hole).slice().reverse(), all = o.concat(h), tri = triangulate(o, [h]);
    const P = all.flatMap(([y, q]) => [(w * k) / S, y, q]), I = [];
    for (let j = 0; j < tri.length; j += 3) if (k === 0) I.push(tri[j + 2], tri[j + 1], tri[j]); else I.push(tri[j], tri[j + 1], tri[j + 2]);
    caps.push(new Geo(P, I));
  }
  const wall = revolve([[0, internal ? rf + (rim || m * 2.5) : bore || 0.01], [w, internal ? rf + (rim || m * 2.5) : bore || 0.01], [w, (internal ? rf + (rim || m * 2.5) : bore || 0.01) + (internal ? -0.001 : 0.001)]], 48);
  let body = Geo.merge([internal ? side.flip() : side, ...caps]);
  // inner / outer cylindrical wall
  const wr = internal ? rf + (rim || m * 2.5) : Math.max(bore, 0.01), wn = internal ? Math.max(48, z) : 48, wp = [], wi = [];
  for (let k = 0; k < wn; k++) { const t = (k * TAU) / wn; wp.push(0, wr * Math.cos(t), wr * Math.sin(t), w, wr * Math.cos(t), wr * Math.sin(t)); }
  for (let k = 0; k < wn; k++) { const k2 = (k + 1) % wn, A = k * 2, B = k2 * 2, C = k2 * 2 + 1, D = k * 2 + 1; if (internal) wi.push(A, B, C, A, C, D); else wi.push(A, C, B, A, D, C); }
  void wall;
  body = Geo.merge([body, new Geo(wp, wi)]);
  if (hub && hubW) body = Geo.merge([body, revolve([[-(hubW - w) / 2, bore], [-(hubW - w) / 2, hub], [w + (hubW - w) / 2, hub], [w + (hubW - w) / 2, bore]], 48)]);
  void web; void chamfer; void holes; void holeR;
  return body;
}

// Compression spring along +X from 0 to len (ground, closed ends)
export function spring({ R, wire, coils, len, dead = 1, seg = 14, perTurn = 28, ovality = 1, R2 = null }) {
  const N = Math.ceil(perTurn * coils), path = [];
  const pitchDead = wire * 1.02, act = coils - 2 * dead, active = len - wire - 2 * dead * pitchDead;
  for (let k = 0; k <= N; k++) {
    const t = (k / N) * coils;
    let x;
    if (t < dead) x = t * pitchDead; else if (t > coils - dead) x = len - wire - (coils - t) * pitchDead; else x = dead * pitchDead + ((t - dead) / act) * active;
    const r = R2 === null ? R : lerp(R, R2, k / N);
    path.push([x + wire / 2, r * Math.cos(t * TAU), r * Math.sin(t * TAU)]);
  }
  if (ovality === 1) return sweep(path, wire / 2, { seg });
  // elliptical wire: section squashed along X (needs the frame aligned with X)
  const prof = poly.circle(1, seg).map(([a, b]) => [a * (wire / 2) * ovality, b * (wire / 2)]);
  return sweep(path, 1, { profile: prof, up: [0, 1, 0] });
}

// Ball bearing about X: rings + balls
export function ballBearing({ bore, od, w, balls = 9 }) {
  const rb = bore / 2, ro = od / 2, rm = (rb + ro) / 2, t = (ro - rb) * 0.3, rBall = (ro - rb) * 0.29;
  const g = [cylX(rb + t, -w / 2, w / 2, { bore: rb, c: 0.4 }), revolve([[-w / 2, ro - t], [-w / 2, ro], [w / 2, ro], [w / 2, ro - t]], 64)];
  const cage = revolve([[-w * 0.16, rm - rBall * 0.4], [-w * 0.16, rm + rBall * 0.4], [w * 0.16, rm + rBall * 0.4], [w * 0.16, rm - rBall * 0.4]], 48);
  const ball = [];
  for (let k = 0; k < balls; k++) { const a = (k * TAU) / balls; ball.push(sphere(rBall, [0, rm * Math.cos(a), rm * Math.sin(a)], 16)); }
  return { rings: Geo.merge(g), cage, balls: Geo.merge(ball) };
}

// Corrugated boot / bellows along X between radii r0 → r1
export function bellows(x0, x1, r0, r1, folds = 6, depth = 6, seg = 36, wall = 1.5) {
  const out = [], inn = [];
  const N = folds * 4;
  for (let k = 0; k <= N; k++) { const t = k / N, r = lerp(r0, r1, t) + (k % 4 === 2 ? depth : k % 2 === 1 ? depth * 0.55 : 0); out.push([lerp(x0, x1, t), r]); inn.push([lerp(x0, x1, t), r - wall]); }
  return revolve(out.concat(inn.reverse()), seg);
}
