// Shared bodywork parts: ray casting onto the skin, woven grilles, wheel-arch liners, seals, wires.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { Geo, M4, box, clamp, lerp, poly, revolve, rod, spline, sweep, v3, extrude, cylX } from './geo.mjs';
import { poly2 } from './sdf.mjs';
import { loops, offsetSurf, trim, thicken } from './surf.mjs';

// Fast ray caster on a shaded Geo
export class Caster {
  constructor(g) {
    this.g = g; const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(g.p), 3)); b.setIndex(new THREE.BufferAttribute(Uint32Array.from(g.i), 1));
    this.bvh = new MeshBVH(b, { maxLeafTris: 4 }); this.idx = b.index.array; this.ray = new THREE.Ray();
  }
  hit(o, d) {
    this.ray.origin.set(...o); this.ray.direction.set(...v3.norm(d));
    const h = this.bvh.raycastFirst(this.ray, THREE.DoubleSide); if (!h) return null;
    return { t: h.distance, p: [h.point.x, h.point.y, h.point.z], n: this.normal(h.faceIndex, h.point) };
  }
  near(p) { const t = {}; const h = this.bvh.closestPointToPoint(new THREE.Vector3(...p), t); return { p: [h.point.x, h.point.y, h.point.z], d: h.distance, n: this.normal(h.faceIndex, h.point) }; }
  normal(f, q) {
    const g = this.g, a = this.idx[f * 3], b = this.idx[f * 3 + 1], c = this.idx[f * 3 + 2], P = (v) => new THREE.Vector3(g.p[v * 3], g.p[v * 3 + 1], g.p[v * 3 + 2]);
    const w = THREE.Triangle.getBarycoord(q, P(a), P(b), P(c), new THREE.Vector3()) || new THREE.Vector3(1, 0, 0);
    return v3.norm([0, 1, 2].map((k) => g.n[a * 3 + k] * w.x + g.n[b * 3 + k] * w.y + g.n[c * 3 + k] * w.z));
  }
}

// projections used by grilles: map (u, v) of a view onto a ray
const RAY = {
  front: (u, v) => [[-3000, u, v], [1, 0, 0]], rear: (u, v) => [[6000, u, v], [-1, 0, 0]],
  right: (u, v) => [[u, 3000, v], [0, -1, 0]], left: (u, v) => [[u, -3000, v], [0, 1, 0]], top: (u, v) => [[u, v, 3000], [0, 0, -1]],
};
// Diamond wire grille filling `outline` (2D, in the given view) on surface g pushed in by `depth`.
// du, dv = cell width / height, r = wire radius; wave = crimp of the wires (woven look)
export function wireGrille(g, outline, view, { du = 24, dv = 13, r = 1.1, depth = 14, wave = 0.8, step = null, seg = 5, inset = 0 } = {}) {
  const c = new Caster(g), d2 = poly2(outline), out = [], ray = RAY[view], st = step || Math.min(du, dv) / 2;
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of outline) { u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const L = Math.hypot(du, dv);
  for (const sg of [1, -1]) {
    const dir = [du / L, (sg * dv) / L];
    // lines u·dv − sg·v·du = const, spaced du·dv
    const kOf = (u, v) => (u * dv - sg * v * du) / (du * dv), ks = [kOf(u0, v0), kOf(u1, v0), kOf(u0, v1), kOf(u1, v1)], k0 = Math.ceil(Math.min(...ks)), k1 = Math.floor(Math.max(...ks));
    for (let k = k0; k <= k1; k++) {
      const base = [k * du, 0]; // point on the line
      const tmax = (Math.max(Math.abs(u0), Math.abs(u1)) + Math.abs(base[0]) + (v1 - v0) * 4 + Math.abs(v1) * 4 + 200);
      // clip to the box
      let a = -Infinity, b = Infinity; for (const [p, q, lo, hi] of [[base[0], dir[0], u0, u1], [base[1], dir[1], v0, v1]]) { const x = (lo - p) / q, y = (hi - p) / q; a = Math.max(a, Math.min(x, y)); b = Math.min(b, Math.max(x, y)); }
      void tmax; if (!(b > a)) continue;
      let run = [];
      const flush = () => { if (run.length > 1) out.push(sweep(run, r, { seg, caps: false })); run = []; };
      const n = Math.ceil((b - a) / st);
      for (let s = 0; s <= n; s++) {
        const t = a + ((b - a) * s) / n, u = base[0] + dir[0] * t, v = base[1] + dir[1] * t;
        if (d2(u, v) > -inset) { flush(); continue; }
        const h = c.hit(...ray(u, v)); if (!h) { flush(); continue; }
        run.push(v3.mad(h.p, h.n, -depth + sg * wave * Math.cos((t / L) * Math.PI * 2)));
      }
      flush();
    }
  }
  return Geo.merge(out);
}
// plate behind an opening: the surface pushed in, cut to the outline grown by `grow`
export function backing(g, f, depth, grow = 6) { return offsetSurf(trim(g, f, { off: grow, hmin: 8 }), -depth); }

// tube along the open edges of a trimmed surface (rubber seal, chrome trim)
export function edgeBead(g, r, { lift = 0, out = 0, seg = 8, min = 60, prof = null } = {}) {
  const L = [];
  for (const { pts, nrm, closed } of loops(g, g.cut || null)) {
    let len = 0; for (let k = 1; k < pts.length; k++) len += v3.dist(pts[k], pts[k - 1]); if (len < min) continue;
    // thin out dense points
    const q = [], qn = []; let acc = 0; pts.forEach((p, k) => { if (k) acc += v3.dist(p, pts[k - 1]); if (!k || acc > 6 || k === pts.length - 1) { q.push(v3.mad(p, nrm[k], lift)); qn.push(nrm[k]); acc = 0; } });
    void out; L.push(sweep(q, r, { seg, closed: closed && q.length > 8, profile: prof, up: qn[0] }));
  }
  return Geo.merge(L);
}

// wheel-arch liner: half drum of radius r about (cx, cz), between |y| = y0 (inner) and y1 (outer), side +1/-1
export function archLiner({ cx, cz, r, y0, y1, a0 = -14, a1 = 194, seg = 48, t = 3, flat = null }) {
  const D = Math.PI / 180, pts = []; for (let k = 0; k <= seg; k++) { const a = (a0 + ((a1 - a0) * k) / seg) * D; pts.push([cx + r * Math.cos(a), flat === null ? cz + r * Math.sin(a) : Math.max(flat, cz + r * Math.sin(a))]); }
  const inn = pts.map(([x, z]) => { const dx = x - cx, dz = z - cz, l = Math.hypot(dx, dz); return [x + (dx / l) * t, z + (dz / l) * t]; });
  const P = [], I = [], n = pts.length;
  for (const y of [y0, y1]) for (const L of [pts, inn]) for (const [x, z] of L) P.push(x, y, z);
  const q = (a, b, c, d) => I.push(a, b, c, a, c, d);
  for (let k = 0; k + 1 < n; k++) { q(k, k + 1, 2 * n + k + 1, 2 * n + k); q(n + k + 1, n + k, 3 * n + k, 3 * n + k + 1); q(n + k, n + k + 1, k + 1, k); q(2 * n + k, 2 * n + k + 1, 3 * n + k + 1, 3 * n + k); }
  // inner wall
  const w = P.length / 3; P.push(cx, y0, cz); for (const [x, z] of pts) P.push(x, y0, z); for (let k = 0; k + 1 < n; k++) I.push(w, w + 1 + k, w + 2 + k);
  let g = new Geo(P, I); return g;
}

// raised lettering / emblem: list of closed 2D outlines (with holes) → extruded, then mapped by a matrix
export const plate = (outer, holes, h, bevel = 0.4) => extrude(outer, h, { holes, bevel });

// matrix that seats a local XY drawing (x right, y up, z out) on a surface point
export function seat(p, n, up = [0, 0, 1]) { const z = v3.norm(n); let y = v3.sub(up, v3.mul(z, v3.dot(up, z))); y = v3.norm(y); const x = v3.cross(y, z); const m = new THREE.Matrix4(); m.set(x[0], y[0], z[0], p[0], x[1], y[1], z[1], p[1], x[2], y[2], z[2], p[2], 0, 0, 0, 1); return m; }
export { M4, clamp, lerp, poly, revolve, spline, cylX, thicken };

// Honeycomb of stretched hexagons on surface g inside `outline` (2D, in the given view). w, h = hexagon size,
// flat = length of its level edges, pu / pv = column / row pitch (neighbouring columns are shifted by pv / 2).
// Where the hexagons of a column don't touch, a level bar closes the gap. swap: hexagon width along v.
export function hexGrille(g, outline, view, { w = 54, h = 33, flat = 38, pu = 45, pv = 67, bar = 3, depth = 16, lift = 0, origin = [0, 0], swap = false, holes = [] } = {}) {
  const c = new Caster(g), d0 = poly2(outline), hd = holes.map((q) => poly2(q)), d2 = (u, v) => hd.reduce((m, f) => Math.max(m, -f(u, v)), d0(u, v)), ray = RAY[view], P = [], I = [], U = outline.map((p) => p[swap ? 1 : 0]), V = outline.map((p) => p[swap ? 0 : 1]), at = (a, b) => (swap ? [b, a] : [a, b]);
  const seen = new Set(), put = (a, b) => {
    const k = [a, b].map((p) => p.map((q) => q.toFixed(1)).join()).sort().join('|'); if (seen.has(k)) return; seen.add(k);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 7)), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], s = [-t[1] * bar * 0.5, t[0] * bar * 0.5];
    let run = null; const flush = () => { if (!run) return; const [k0, k1] = run; run = null; const e = [k0 / n, k1 / n].map((q) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]), q = []; for (const p of e) for (const m of [1, -1]) { const r = ray(...at(p[0] + s[0] * m, p[1] + s[1] * m)), hit = c.hit(...r); if (!hit) return; q.push(v3.mad(hit.p, r[1], -lift), v3.mad(hit.p, r[1], depth)); }
      const o = P.length / 3; for (const p of q) P.push(...p); for (const f of [[0, 2, 6, 4], [1, 0, 4, 5], [2, 3, 7, 6]]) I.push(o + f[0], o + f[1], o + f[2], o + f[0], o + f[2], o + f[3]); };
    for (let k = 0; k < n; k++) { const m = (k + 0.5) / n; if (d2(...at(a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m)) < 0) { if (!run) run = [k, k + 1]; else run[1] = k + 1; } else flush(); } flush();
  };
  for (let i = Math.floor((Math.min(...U) - origin[0]) / pu) - 1; i <= (Math.max(...U) - origin[0]) / pu + 1; i++) for (let j = Math.floor((Math.min(...V) - origin[1]) / pv) - 1; j <= (Math.max(...V) - origin[1]) / pv + 1; j++) {
    const x = origin[0] + i * pu, y = origin[1] + (j + (i & 1 ? 0.5 : 0)) * pv, H = [[w / 2, 0], [flat / 2, h / 2], [-flat / 2, h / 2], [-w / 2, 0], [-flat / 2, -h / 2], [flat / 2, -h / 2]].map(([a, b]) => [x + a, y + b]);
    for (let k = 0; k < 6; k++) put(H[k], H[(k + 1) % 6]); if (pv > h + 4) put([x - pu + w / 2, y + pv / 2], [x + pu - w / 2, y + pv / 2]);
  }
  // both windings: the bars are thin and seen from every side
  const n = I.length; for (let k = 0; k < n; k += 3) I.push(I[k], I[k + 2], I[k + 1]); const o = new Geo(P, I); return Geo.merge([new Geo(P, I.slice(0, n)).shade(20), new Geo(o.p, Uint32Array.from(I.slice(n))).shade(20)]);
}
// flat decal: a quad w × h seated by matrix M; → { geo, uv }
export function decalQuad(w, h, M) { const g = new Geo([-w / 2, -h / 2, 0, w / 2, -h / 2, 0, w / 2, h / 2, 0, -w / 2, h / 2, 0], [0, 1, 2, 0, 2, 3], [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]).apply(M); return { geo: g, uv: Float32Array.from([0, 0, 1, 0, 1, 1, 0, 1]) }; }

// hinge pillars: the closed box of the body shell that the front edge of each door is bolted to. Seen when a door is open.
export function hingePillars(sc, { x0, x1, y, z0, z1, d = 95, wall = null }) {
  const P = sc.part('hinge-pillars', { name: 'Hinge pillars', cat: 'structure', desc: 'The doors hang on these closed boxes between the front wheels and the cabin.', label: false, explode: [0, 0, 820, 0.2] });
  if (wall) P.add(box(wall.x, 0, (wall.z0 + wall.z1) / 2, 8, 2 * (y - d + 6), wall.z1 - wall.z0, 2), 'satinBlack'); // bulkhead in front of the footwells
  for (const s of [1, -1]) { P.add(box((x0 + x1) / 2, (y - d / 2) * s, (z0 + z1) / 2, x1 - x0, d, z1 - z0, 9), 'satinBlack'); for (const f of [0.22, 0.78]) { const z = z0 + (z1 - z0) * f; P.add(box(x0 + 26, (y + 9) * s, z, 40, 22, 54, 5), 'satinBlack').add(rod([x0 + 26, (y + 20) * s, z - 40], [x0 + 26, (y + 20) * s, z + 40], 7, { c: 1.5 }), 'zinc'); } }
}
