// Running gear shared by the cars: wheels, tyres, brakes, hubs, links, spring/damper units, drive shafts.
// Local frame of everything that spins: axis = +X pointing OUTWARD, origin on the wheel centre plane.
import { DEG, Geo, M4, TAU, bellows, bolt, box, clamp, cylX, extrude, lerp, merge, polarX, poly, revolve, rod, smooth, sphere, spring, sweep, v3 } from './geo.mjs';
import * as THREE from 'three';
import * as S from './sdf.mjs';

// --- wheel rim: revolved profile. width in inches between bead seats
export function rimProfile(dia, width) {
  const R = (dia * 25.4) / 2, w = (width * 25.4) / 2;
  return [[w + 8, R + 13], [w + 11, R + 9], [w + 9.5, R - 3], [w + 1, R - 13], [w - 14, R - 19], [w - 34, R - 22], [10, R - 32], [-w + 40, R - 26], [-w + 16, R - 16], [-w - 2, R - 9], [-w - 9.5, R - 3], [-w - 11, R + 9], [-w - 8, R + 13],
    [-w - 1.5, R + 12], [-w + 1, R], [-w + 20, R - 1], [-w + 34, R - 14], [-24, R - 25], [16, R - 25], [w - 44, R - 15], [w - 20, R - 1], [w - 1, R], [w + 1.5, R + 12]];
}
// spoke running from (u0, v0) to (u1, v1) in the wheel plane (u radial along the sector axis, v across).
// face(t) = axial position of its outer face, th(t) = thickness, hw(t) = half width, crown = roof slope of the face
export function spoke({ u0, v0, u1, v1, face, th, hw, crown = 0.22, r = 5, mirror = true }) {
  const du = u1 - u0, dv = v1 - v0, L = Math.hypot(du, dv), cu = du / L, cv = dv / L;
  return (x, u, v) => {
    if (mirror) v = Math.abs(v);
    const a = (u - u0) * cu + (v - v0) * cv, t = clamp(a / L, 0, 1), d = Math.abs((u - u0) * -cv + (v - v0) * cu);
    const f = face(t) - d * crown, tk = th(t), w = hw(t);
    const qx = Math.abs(x - (f - tk / 2)) - tk / 2 + r, qy = d - w + r, qz = Math.max(-a, a - L);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0), oz = Math.max(qz, 0);
    return (Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy), 0) - r) * 0.92;
  };
}
// Lofted spoke in the sector frame (x axial, y = radial axis of the sector, z across). line(t) → [u, v, x] is the
// centre of the outer face; sec(t) → { w, th, b, d, c, wb }: half width, thickness, edge bevel width / drop, crown
// drop towards the edge, half width at the back. The outer end is wrapped onto the barrel radius rEnd.
export function loftSpoke({ line, sec, rEnd, seg = 30, hard = 24 }) {
  const M = 11, P = [], I = [];
  for (let k = 0; k <= seg; k++) {
    const t = k / seg, a = line(Math.max(0, t - 0.01)), b = line(Math.min(1, t + 0.01)), c = line(t), du = b[0] - a[0], dv = b[1] - a[1], l = Math.hypot(du, dv), su = -dv / l, sv = du / l, q = { b: 3, d: 3, c: 0, ...sec(t) }, wb = q.wb ?? q.w * 0.8, sk = q.skew || 0;
    const row = [[-wb + 3, -q.th], [-wb, -q.th + 3], [-q.w, -q.d - q.c * 1.0 - sk], [-q.w + q.b, -q.c - sk], [-(q.w - q.b) * 0.5, -q.c * 0.25 - sk * 0.5], [0, 0], [(q.w - q.b) * 0.5, -q.c * 0.25 + sk * 0.5], [q.w - q.b, -q.c + sk], [q.w, -q.d - q.c + sk], [wb, -q.th + 3], [wb - 3, -q.th]];
    for (const [s, x] of row) { let u = c[0] + su * s, v = c[1] + sv * s; if (rEnd && t > 0.8) { const r = Math.hypot(u, v), g = lerp(1, rEnd / r, k === seg ? 1 : smooth(0.8, 1, t) * 0.6); u *= g; v *= g; } P.push(c[2] + x, u, v); }
  }
  for (let k = 0; k < seg; k++) for (let j = 0; j < M; j++) { const a = k * M + j, b = k * M + ((j + 1) % M), c = a + M, d = b + M; I.push(a, b, d, a, d, c); }
  for (const k of [0, seg]) { const o = k * M; for (let j = 1; j + 1 < M; j++) k ? I.push(o, o + j, o + j + 1) : I.push(o, o + j + 1, o + j); }
  const g = new Geo(P, I); if (g.volume() < 0) g.flipWinding(); return g.shade(hard);
}
// turned faces: triangles that lie in one of the planes x = X get exact normals of their own, so no blotches show
function flatFace(g, X) {
  const p = Array.from(g.p), n = Array.from(g.n), I = Array.from(g.i), on = (k, x) => Math.abs(g.p[k * 3] - x) < 0.12, map = new Map();
  for (let t = 0; t < I.length; t += 3) for (const x of X) if (on(I[t], x) && on(I[t + 1], x) && on(I[t + 2], x)) for (let c = 0; c < 3; c++) { const k = I[t + c]; if (!map.has(k)) { map.set(k, p.length / 3); p.push(x, g.p[k * 3 + 1], g.p[k * 3 + 2]); n.push(1, 0, 0); } I[t + c] = map.get(k); }
  return new Geo(p, I, n);
}
// wheel built from lofts: turned barrel, `spokes` (list of Geo in one sector) repeated n times, hub with bolt pockets
export function wheelLoft({ dia, width, n, spokes, hubFace, mount, hubR = 74, capR = 31, bolts = 5, pcd = 112, boltR = 15.5, boltFace = null, rim = null, scallop = null, h = 1.7, turn = 0 }) {
  const bw = TAU / bolts, bf = boltFace ?? hubFace - 14, pr = rim || rimProfile(dia, width);
  const hub = (x, y, z) => { const r = Math.hypot(y, z), a = Math.atan2(z, y), R0 = scallop ? scallop(a) : hubR, qx = Math.max(x - hubFace, mount - x) + 5, qr = r - R0 + 5; let d = Math.min(Math.max(qx, qr), 0) + Math.hypot(Math.max(qx, 0), Math.max(qr, 0)) - 5; d = Math.max(d, -(Math.max(r - capR, hubFace - 16 - x))); const b = a - bw * Math.round(a / bw), br = Math.hypot(r * Math.cos(b) - pcd / 2, r * Math.sin(b)); return Math.max(d, -Math.max(br - boltR, bf - x), -Math.max(r - 33, x - (hubFace - 18))); };
  return Geo.merge([revolve([...pr, pr[0]], 180).shade(26), flatFace(S.mesh(hub, { min: [mount - 6, -hubR - 14, -hubR - 14], max: [hubFace + 6, hubR + 14, hubR + 14], h, err: 0.03, name: 'hub' }), [hubFace, bf]), ...spokes.map((g) => polarX(g.rx(turn), n))]);
}
// n-fold wheel: `sector(x, u, v)` is the spoke shape around u = radial axis; solids are blended with radius k
export function wheel({ dia, width, n, sector, hubFace, mount, hubR = 74, capR = 31, bolts = 5, pcd = 112, boltR = 15.5, boltFace = null, k = 11, h = 2, err = 0.05, extraCut = null, flare = 9 }) {
  const R = (dia * 25.4) / 2, w = (width * 25.4) / 2, W = TAU / n, bw = TAU / bolts;
  const bf = boltFace ?? hubFace - 14;
  // the rim barrel is turned (a pure revolve); spokes and hub are one blended solid that runs into its wall
  const f = (x, y, z) => {
    const r = Math.sqrt(y * y + z * z);
    let a = Math.atan2(z, y); const q = a - W * Math.round(a / W), u = r * Math.cos(q), v = r * Math.sin(q);
    const hx = Math.max(x - hubFace, mount - x);
    let d = Math.min(Math.max(hx, r - hubR), 0) + Math.hypot(Math.max(hx, 0), Math.max(r - hubR, 0)); const sp = sector(x, u, v); let h2 = k - Math.abs(d - sp); d = Math.min(d, sp) - (h2 > 0 ? (h2 * h2) / (4 * k) : 0);
    // the root of each spoke flares into the barrel
    const wall = (R - 17) - r, fl = flare; h2 = fl - Math.abs(d - wall); if (h2 > 0 && d < fl * 1.6) d = Math.min(d, Math.max(d - (h2 * h2) / (4 * fl), Math.max(x - (w - 2), -w + 30 - x)));
    d = Math.max(d, r - (R - 14.5));
    // centre bore, bolt pockets
    d = Math.max(d, -(Math.max(r - capR, hubFace - 16 - x)));
    const b = a - bw * Math.round(a / bw), bu = r * Math.cos(b) - pcd / 2, bv = r * Math.sin(b), br = Math.sqrt(bu * bu + bv * bv);
    d = Math.max(d, -Math.max(br - boltR, bf - x)); d = Math.max(d, -(Math.max(r - 33, x - (hubFace - 18))));
    if (extraCut) d = Math.max(d, -extraCut(x, y, z, r, u, v));
    return d;
  };
  const pr = rimProfile(dia, width), rim = revolve([...pr, pr[0]], 180).shade(26);
  const g = Geo.merge([rim, S.mesh(f, { min: [mount - 8, -R - 4, -R - 4], max: [w + 14, R + 4, R + 4], h, err, name: 'wheel' })]);
  return g;
}
export function wheelBolts({ n = 5, pcd = 112, face, d = 14, head = 'hex' }) { return polarX(bolt(d, 0, { head }).apply(M4.mul(M4.rz(Math.PI))).at(face, pcd / 2, 0), n); }
export function centreCap(r, face) { return revolve([[face - 8, 0], [face - 8, r], [face - 1.5, r], [face, r - 2], [face - 0.6, r - 4], [face + 0.8, 0]], 64); }

// --- tyre: section width, aspect %, rim. pattern(a, x) → groove depth 0..1; pitches = repeats per turn
export function tyre({ sec, ar, dia, rimW, pattern, cuts, pitches = 62, per = 8, depth = 7, crown = 4 }) {
  const Rr = (dia * 25.4) / 2, Ro = Rr + (sec * ar) / 100, w = (rimW * 25.4) / 2, hs = sec / 2 + 3, ht = sec * 0.445, N = pitches * per;
  const side = (s) => [[s * (w - 6), Rr - 1], [s * (w + 3), Rr + 1], [s * (w + 11), Rr + 11], [s * (w + 15), Rr + 15], [s * (hs + 1.5), Rr + 21], [s * (hs + 2.2), Rr + 26], [s * (hs + 0.4), Rr + 30], [s * (hs + 0.8), lerp(Rr, Ro, 0.52)], [s * (hs - 2), lerp(Rr, Ro, 0.68)], [s * (hs - 6.5), lerp(Rr, Ro, 0.82)], [s * (hs - 11), Ro - 9.5], [s * (ht + 1.5), Ro - 4.5]];
  const xs = cuts.flatMap(([a, b]) => [a - 0.02, a + 0.02, b - 0.02, b + 0.02]).concat([-ht, ht]);
  for (let x = -ht; x < ht; x += 9) xs.push(x);
  const X = [...new Set(xs.filter((x) => x >= -ht && x <= ht).map((x) => +x.toFixed(2)))].sort((a, b) => a - b);
  const L = side(-1), Rt = side(1).reverse(), rows = [], P = [], I = [];
  const m = L.length + X.length + Rt.length;
  for (let k = 0; k < N; k++) {
    const a = (k * TAU) / N, c = Math.cos(a), s = Math.sin(a), ph = (k % per) / per, pi = Math.floor(k / per);
    for (const [x, r] of L) P.push(x, r * c, r * s);
    for (const x of X) { const e = Math.abs(x) / ht, r = Ro - crown * e * e - depth * clamp(pattern(ph, x, pi), 0, 1); P.push(x, r * c, r * s); }
    for (const [x, r] of Rt) P.push(x, r * c, r * s);
  }
  void rows;
  for (let k = 0; k < N; k++) { const k2 = (k + 1) % N; for (let j = 0; j + 1 < m; j++) { const a = k * m + j, b = k * m + j + 1, c = k2 * m + j + 1, d = k2 * m + j; I.push(a, c, b, a, d, c); } }
  const g = new Geo(P, I); if (g.p.length && g.volume() < 0) g.flipWinding();
  return { geo: g.shade(34), Ro, Rr, hs };
}
// ring on the outer sidewall carrying the lettering decal (uv: u around, v outward)
export function sidewallRing({ Rr, Ro, hs }, { r0 = 0.34, r1 = 0.8, seg = 160 } = {}) {
  const P = [], N = [], U = [], I = [], a = lerp(Rr, Ro, r0), b = lerp(Rr, Ro, r1), M = 6;
  const xAt = (r) => { const t = (r - Rr) / (Ro - Rr); return t < 0.52 ? hs + 1.4 : hs + 1.4 - Math.pow((t - 0.52) / 0.3, 1.7) * 6.6; };
  for (let k = 0; k <= seg; k++) for (let j = 0; j <= M; j++) { const t = (k / seg) * TAU, r = lerp(a, b, j / M); P.push(xAt(r) + 0.35, r * Math.cos(t), r * Math.sin(t)); const dr = (xAt(r + 1) - xAt(r - 1)) / 2, n = v3.norm([1, -dr * Math.cos(t), -dr * Math.sin(t)]); N.push(...n); U.push(1 - k / seg, j / M); }
  for (let k = 0; k < seg; k++) for (let j = 0; j < M; j++) { const q = k * (M + 1) + j; I.push(q, q + 1, q + M + 2, q, q + M + 2, q + M + 1); }
  return { geo: new Geo(P, I, N), uv: Float32Array.from(U) };
}

// --- ventilated disc. holes: { rows:[[r, count, phaseDeg]…], d }
export function brakeDisc({ R, r, t, hatR = 74, mount, vanes = 40, holes = null, plates = 0.34, bobbins = 12, grooves = 0 }) {
  const pt = t * plates, circ = (a, b) => ({ o: poly.circle(a, 128), h: poly.circle(b, 96) });
  const { o, h } = circ(R, r), hl = [h];
  if (holes) for (const [rr, n, ph] of holes.rows) for (let k = 0; k < n; k++) hl.push(poly.circle(holes.d / 2, 8, rr * Math.cos(ph * DEG + (k * TAU) / n), rr * Math.sin(ph * DEG + (k * TAU) / n)));
  const plate = extrude(o, pt, { holes: hl, bevel: 0.5 }).apply(M4.ry(Math.PI / 2)); // XY → faces along X
  const ring = [plate.at(-t / 2, 0, 0), plate.at(t / 2 - pt, 0, 0)];
  const vs = []; for (let k = 0; k < vanes; k++) { const a = (k * TAU) / vanes, pts = []; for (let j = 0; j <= 5; j++) { const q = j / 5, rr = lerp(r + 4, R - 3, q), th = a + q * 0.32; pts.push([0, rr * Math.cos(th), rr * Math.sin(th)]); } vs.push(sweep(pts, 1, { profile: poly.rect(t - 2 * pt + 1, 4.5), up: [1, 0, 0] })); }
  void grooves;
  const hat = revolve([[mount, 36], [mount, hatR + 2], [mount - 4, hatR + 6], [6, hatR + 10], [4, r - 9], [-5, r - 8], [-5, hatR + 16], [-1, hatR + 4], [mount - 8, hatR - 2], [mount - 8, 36]], 96);
  const bb = polarX(merge(cylX(7.5, -7, 7, { c: 1, seg: 20 }), cylX(10, 4, 6.5, { seg: 20 }), cylX(4, -9, 9, { seg: 12 })).at(0, r - 3, 0), bobbins), ears = polarX(box(0, r - 2, 0, 9, 16, 17, 3), bobbins);
  return { ring: merge(ring), vanes: merge(vs), hat: merge(hat, ears), bobbins: bb };
}

// --- fixed caliper centred on angle 0 (+Y), straddling the disc; pistons per side
export function caliper({ R, t, half = 34, rIn, rOut, wide = 70, pistons = [26, 28, 32], h = 2.6 }) {
  const rm = (rIn + rOut) / 2, hr = (rOut - rIn) / 2, A = half * DEG, np = pistons.length;
  const pist = []; for (const s of [-1, 1]) pistons.forEach((pr, k) => { const a = ((k - (np - 1) / 2) / np) * 2 * A * 0.92; const c = Math.cos(a), q = Math.sin(a), rr = rIn + pr * 0.98 + 6; pist.push(S.cyl([s * (t / 2 + 16), rr * c, rr * q], [s * (wide + 4), rr * c, rr * q], pr + 5.5, 5)); });
  const P = S.union(...pist);
  const body = (x, y, z) => { const r = Math.sqrt(y * y + z * z), a = Math.atan2(z, y); const dr = Math.abs(r - rm) - hr + 9, da = (Math.abs(a) - A) * rm + 9, dx = Math.abs(x) - wide + 9 + Math.max(0, r - (rOut - 24)) * 0.35; const o = Math.hypot(Math.max(dr, 0), Math.max(da, 0), Math.max(dx, 0)); return o + Math.min(Math.max(dr, da, dx), 0) - 9; };
  const f = (x, y, z) => {
    let d = body(x, y, z); const p = P(x, y, z); let q = 9 - Math.abs(d - p); d = Math.min(d, p) - (q > 0 ? (q * q) / 36 : 0);
    const r = Math.sqrt(y * y + z * z), a = Math.atan2(z, y), ax = Math.abs(x);
    d = Math.max(d, -Math.max(ax - t / 2 - 4, r - R - 5)); // disc slot
    d = Math.max(d, -Math.max(ax - t / 2 - 17, (Math.abs(a) - A * 0.5) * rm, rIn - 40 - r)); // pad window
    d = Math.max(d, -Math.max(ax - t / 2 - 17, r - (rOut - 26), (Math.abs(a) - A * 0.86) * rm)); // pad cavity
    return d;
  };
  const yz = rOut + 12, g = S.mesh(f, { min: [-wide - 12, rIn * Math.cos(A) - 30, -yz * Math.sin(A) - 24], max: [wide + 12, yz, yz * Math.sin(A) + 24], h, err: 0.18, name: 'caliper' });
  const pad = (s) => { const pr = [[rIn + 3, -56], [rIn + 3, 56], [R - 4, 64], [R - 4, -64]]; const q = extrude(pr, 10, { bevel: 1 }); return q.apply(new THREE.Matrix4().set(0, 0, 1, s > 0 ? t / 2 + 1.2 : -t / 2 - 11.2, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); };
  const pins = merge(...[-1, 1].map((s) => rod([-wide + 8, (rOut - 12) * Math.cos(A * 0.36), s * (rOut - 12) * Math.sin(A * 0.36)], [wide - 8, (rOut - 12) * Math.cos(A * 0.36), s * (rOut - 12) * Math.sin(A * 0.36)], 3.4, { seg: 14 })));
  const spr = box(0, rOut - 16, 0, t + 24, 2.4, rm * A * 0.5, 0.6);
  return { body: g, pads: merge(pad(1), pad(-1)), pins, clip: spr };
}

// --- suspension links. Node-local: from the origin along +X, length L
export function link(L, { w = 30, t = 20, end = 17, mid = 1, bend = 0, eyes = true } = {}) {
  const pts = [], n = 18; for (let k = 0; k <= n; k++) { const q = k / n; pts.push([lerp(end * 0.6, L - end * 0.6, q), 0, bend * Math.sin(Math.PI * q)]); }
  const g = [sweep(pts, 1, { profile: poly.rect(w, t, Math.min(w, t) * 0.42, 5), up: [0, 1, 0], scale: (q) => (0.78 + 0.22 * Math.sin(Math.PI * q) * mid + 0.22 * Math.pow(Math.abs(2 * q - 1), 5)) })];
  const ends = eyes ? [0, L].map((x) => merge(revolve([[-t * 0.62, end - 6], [-t * 0.62, end], [t * 0.62, end], [t * 0.62, end - 6]], 32), revolve([[-t * 0.72, 5], [-t * 0.72, 7], [-t * 0.3, end - 6.5], [t * 0.3, end - 6.5], [t * 0.72, 7], [t * 0.72, 5]], 28)).apply(M4.mul(M4.t(x, 0, 0), M4.ry(Math.PI / 2)))) : [];
  return { arm: merge(g), ends: merge(ends) };
}
export const between = (a, b, up = [0, 0, 1]) => M4.axisX(a, v3.sub(b, a), up);

// coil-over along +X from the lower eye (0) to the top mount (L). Returns parts by material.
export function coilover({ L, body = 25, rodR = 10, sR = 45, wire = 12, coils = 6.5, s0 = 0.34, s1 = 0.93, reservoir = false }) {
  const bl = L * 0.62, a = L * s0, b = L * s1;
  return {
    body: merge(revolve([[16, 0], [16, body], [bl, body], [bl + 3, body - 2], [bl + 3, 0]], 40), revolve([[-14, 8], [-14, 15], [14, 15], [14, 8]], 28).apply(M4.ry(Math.PI / 2)), revolve([[a - 7, body], [a - 7, sR + 5], [a, sR + 6], [a, sR - 8], [a + 9, sR - 9], [a + 9, body]], 56), ...Array.from({ length: 9 }, (_, k) => revolve([[a + 14 + k * 5, body - 0.5], [a + 16 + k * 5, body + 1.6], [a + 18 + k * 5, body - 0.5]], 40))),
    rod: merge(cylX(rodR, bl, L - 6, { seg: 28 })),
    top: merge(revolve([[b, 12], [b, sR + 6], [b + 6, sR + 6], [b + 10, sR - 12], [L - 6, 26], [L, 24], [L, 9], [b + 2, 11]], 56)),
    boot: revolve([[bl + 6, 12], [bl + 6, 18], [bl + 26, 22], [bl + 40, 18], [bl + 46, 12]], 32),
    spring: spring({ R: sR, wire, coils, len: b - a, seg: 14, perTurn: 30 }).at(a, 0, 0),
    reservoir: reservoir ? cylX(20, 0, 110, { c: 4, seg: 32 }) : null, span: [a, b],
  };
}

// CV drive shaft along +X from the inner joint (0) to the outer (L)
export function driveShaft(L, { d = 30, inner = 52, outer = 46, boot = 40 } = {}) {
  return {
    shaft: merge(cylX(d / 2, 30, L - 26, { seg: 28 }), cylX(inner, -26, 34, { c: 3, seg: 56 }), revolve([[L - 30, outer * 0.55], [L - 30, outer], [L + 6, outer], [L + 26, outer * 0.62], [L + 60, 15], [L + 60, 0], [L - 30, 0]], 56), polarX(bolt(8, 0).at(-27, inner - 9, 0), 6)),
    boots: merge(bellows(32, 104, inner - 3, d / 2 + 3, 5, 5), bellows(L - 96, L - 28, d / 2 + 3, outer - 3, 5, 5)),
  };
}
void smooth; void sphere;
