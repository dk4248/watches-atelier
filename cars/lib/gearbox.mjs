// Gearbox and axle hardware shared by the cars. Shafts lie along X unless stated.
import * as THREE from 'three';
import { DEG, Geo, M4, TAU, bolt, box, cylX, extrude, gear, lerp, merge, polarX, poly, revolve, rod, shaft, sphere, sweep, v3 } from './geo.mjs';
import * as S from './sdf.mjs';
import { meshPhase } from './engine.mjs';

const YZ = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1);
export const toX = (g) => g.apply(YZ); // XY drawing → (y, z), extruded along +x

// two gears on parallel shafts at centre distance c (a drives; dir = angle of the line a → b in the y→z plane)
export function pair({ za, zb, c, w, helix = 22, dir = -Math.PI / 2, boreA, boreB, x = 0, phaseA = 0, wb = w }) {
  const m = (2 * c) / (za + zb), A = gear({ z: za, m, w, helix, bore: boreA }).rx(phaseA).at(x, 0, 0), B = gear({ z: zb, m, w: wb, helix: -helix * (wb / w), bore: boreB }).rx(meshPhase(phaseA, za, zb, dir)).at(x + (w - wb) / 2, 0, 0);
  return { a: A, b: B, m, ra: (za * m) / 2, rb: (zb * m) / 2 };
}
// loose-gear furniture: dog ring + cone on one side (side = +1 towards +x)
export function dogs({ r, x, side, n = 36, w = 5, cone = 9 }) {
  const t = extrude(Array.from({ length: n }, (_, k) => { const a = (k * TAU) / n, d = TAU / n; return [[r - 3.4, a], [r - 0.6, a + d * 0.22], [r - 0.6, a + d * 0.42], [r - 3.4, a + d * 0.64]].map(([q, b]) => [q * Math.cos(b), q * Math.sin(b)]); }).flat(), w, { holes: [poly.circle(r * 0.55, 40)] });
  const g = merge(toX(t).at(side > 0 ? x : x - w, 0, 0)), c = revolve([[x + side * w, r * 0.56], [x + side * w, r - 6], [x + side * (w + cone), r - 8.5], [x + side * (w + cone), r * 0.56]], 56);
  return { teeth: g, cone: c };
}
// synchroniser hub (fixed to the shaft) and the sliding sleeve around it, centred on x = 0
export function synchro({ r, w = 32, bore }) {
  const hub = merge(revolve([[-w * 0.34, bore], [-w * 0.34, bore + 9], [-w * 0.12, bore + 11], [-w * 0.12, r - 12], [-w * 0.36, r - 10], [-w * 0.36, r - 1.5], [w * 0.36, r - 1.5], [w * 0.36, r - 10], [w * 0.12, r - 12], [w * 0.12, bore + 11], [w * 0.34, bore + 9], [w * 0.34, bore]], 64), polarX(box(0, r - 3, 0, w * 0.6, 7, 11, 1.5), 3));
  const n = 36, inner = Array.from({ length: n }, (_, k) => { const a = (k * TAU) / n, d = TAU / n; return [[r - 0.4, a], [r - 3.1, a + d * 0.2], [r - 3.1, a + d * 0.44], [r - 0.4, a + d * 0.64]].map(([q, b]) => [q * Math.cos(b), q * Math.sin(b)]); }).flat();
  const teeth = toX(extrude(poly.circle(r + 3.5, 72), w * 0.86, { holes: [inner] })).at(-w * 0.43, 0, 0), sleeve = merge(teeth, revolve([[-w * 0.43, r + 2], [-w * 0.43, r + 10], [-4.6, r + 10], [-4.6, r + 5], [4.6, r + 5], [4.6, r + 10], [w * 0.43, r + 10], [w * 0.43, r + 2]], 72));
  const rings = merge(...[-1, 1].map((s) => merge(revolve([[s * w * 0.44, r - 9.5], [s * w * 0.44, r - 1], [s * (w * 0.44 + 3), r - 1], [s * (w * 0.44 + 8), r - 7], [s * (w * 0.44 + 8), r - 9.5]], 56))));
  return { hub, sleeve, rings, grooveR: r + 5 };
}
// shift fork sitting in a sleeve groove; rail parallel to X at (ry, rz), shaft axis at the origin
export function fork({ r, rail, w = 8 }) {
  const a0 = Math.atan2(rail[1], rail[0]), arc = (a) => [0, (r + 7) * Math.cos(a), (r + 7) * Math.sin(a)], f = S.smin(5, ...Array.from({ length: 16 }, (_, k) => { const a = a0 - 1.62 + (k * 3.24) / 16, b = a0 - 1.62 + ((k + 1) * 3.24) / 16; return S.beam(arc(a), arc(b), w * 1.3, 12, 2.5, [1, 0, 0], w * 1.3, 12); }), S.beam([0, (r + 9) * Math.cos(a0), (r + 9) * Math.sin(a0)], [0, rail[0], rail[1]], 24, w * 1.4, 3, [1, 0, 0]), S.cyl([-19, rail[0], rail[1]], [19, rail[0], rail[1]], 14, 2), ...[-1.62, 1.62].map((q) => S.sphere([0, (r + 5) * Math.cos(a0 + q), (r + 5) * Math.sin(a0 + q)], 7)));
  const R = r + 24, q = Math.hypot(...rail) + 22; return S.mesh(S.sub(f, S.cyl([-30, rail[0], rail[1]], [30, rail[0], rail[1]], 8.1), S.cyl([-30, 0, 0], [30, 0, 0], r + 0.6)), { min: [-24, -q, -q], max: [24, q, q], h: 2, err: 0.12, name: 'fork' });
}

// bevel / hypoid gear about X: teeth on a cone. r = outer pitch radius, cone = pitch cone half-angle (deg),
// face = tooth length along the cone, spiral in degrees. The large end sits at x = 0, apex towards +x.
export function bevelGear({ z, r, cone, face, h = 7, spiral = 35, bore = 20, back = 14, hub = 0 }) {
  const c = cone * DEG, sx = Math.cos(c), sr = Math.sin(c), P = [], I = [], NS = 7, NP = 6, st = TAU / z; // walk along the cone: x += sx, r -= sr
  const root = 0.58 * h, tip = 0.42 * h, nx = sr, nr = Math.cos(c); // outward normal of the cone surface (x, r)
  const prof = [[-0.5, -root], [-0.27, -root], [-0.13, tip], [0.13, tip], [0.27, -root], [0.5, -root]];
  for (let s = 0; s <= NS; s++) {
    const t = s / NS, l = face * t, k = 1 - (l * sr) / r, x = l * sx, R = r - l * sr, tw = (l * Math.tan(spiral * DEG)) / (r - (face * sr) / 2);
    for (let q = 0; q < z; q++) for (const [a, d] of prof) { const dd = d * k, ang = (q + a) * st + tw; P.push(x + dd * nx, (R + dd * nr) * Math.cos(ang), (R + dd * nr) * Math.sin(ang)); }
  }
  const m = z * NP; for (let s = 0; s < NS; s++) for (let j = 0; j < m; j++) { const j2 = (j + 1) % m, a = s * m + j, b = s * m + j2, d = (s + 1) * m + j, e = (s + 1) * m + j2; I.push(a, b, e, a, e, d); }
  const teeth = new Geo(P, I), out = [], w = teeth.shade(28);
  // is the winding outward? compare with the cone normal
  if (w.n[0] * nx + (w.n[1] * w.p[1] + w.n[2] * w.p[2]) / (Math.hypot(w.p[1], w.p[2]) || 1) * nr < -0.2) out.push(w.flip()); else out.push(w);
  const xe = face * sx, re = r - face * sr, dr = root * nr, dx = root * nx; // blank under the teeth
  out.push(revolve([[-dx, r - dr], [-dx - 1, r - dr - 1], [-back, r - dr - 5], [-back, bore], [xe - dx + (hub || 0), bore], [xe - dx + (hub || 0), Math.max(bore + 8, re - dr * (re / r) - 2)], [xe - dx, re - dr * (re / r)]], 96).shade(30));
  // end faces of the teeth
  return Geo.merge(out);
}

// Torsen type-1 core about X (the axle axis): two worm side gears, three pairs of worm wheels with spur ends
export function torsen({ R = 62, sideR = 24, w = 44 }) {
  const side = (s) => { const g = gear({ z: 13, m: (2 * sideR) / 13 * 0.86, w: w * 0.92, helix: 42 * s, bore: 14 }); return g.at(s > 0 ? 2 : -w * 0.92 - 2, 0, 0); };
  const wheels = [], ends = [], pins = []; const wr = 17;
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) {
    const a = (k * TAU) / 3 + (s > 0 ? 0.23 : -0.23), c = [s * w * 0.48, (sideR + wr * 0.86) * Math.cos(a), (sideR + wr * 0.86) * Math.sin(a)], ax = [0, -Math.sin(a), Math.cos(a)], M = M4.axisX(c, ax);
    wheels.push(gear({ z: 12, m: (2 * wr) / 14, w: 24, helix: 48, bore: 5, steps: 6 }).at(-12, 0, 0).apply(M)); for (const q of [-1, 1]) ends.push(gear({ z: 14, m: (2 * (wr + 2)) / 16, w: 7, bore: 5 }).at(q > 0 ? 14 : -21, 0, 0).apply(M)); pins.push(cylX(4.8, -26, 26).apply(M));
  }
  void R; return { left: side(-1), right: side(1), wheels: merge(wheels), ends: merge(ends), pins: merge(pins) };
}

// friction-plate stack (wet clutch): alternating steel and friction discs between x0 and x1
export function plateStack({ x0, x1, rIn, rOut, n, tf = 1.8 }) {
  const st = [], fr = [], p = (x1 - x0) / n; for (let k = 0; k < n; k++) { const x = x0 + k * p; (k % 2 ? fr : st).push(revolve([[x, rIn + (k % 2 ? 0 : 5)], [x, rOut - (k % 2 ? 5 : 0)], [x + Math.min(tf, p * 0.8), rOut - (k % 2 ? 5 : 0)], [x + Math.min(tf, p * 0.8), rIn + (k % 2 ? 0 : 5)]], 72)); }
  return { steel: merge(st), friction: merge(fr) };
}
// dry clutch: disc (with torsion springs), pressure plate + cover, on a flywheel face at x = 0, towards +x
export function dryClutch({ R = 120, hub = 15 }) {
  const lin = [revolve([[0.5, R * 0.62], [0.5, R], [4, R], [4, R * 0.62]], 96), revolve([[5.4, R * 0.62], [5.4, R], [8.9, R], [8.9, R * 0.62]], 96)], plate = [revolve([[3.8, R * 0.4], [3.8, R * 0.97], [5.6, R * 0.97], [5.6, R * 0.4]], 96), revolve([[-3, hub], [-3, 26], [2, 28], [2, R * 0.46], [7.4, R * 0.46], [7.4, 28], [13, 26], [13, hub]], 64)];
  const sp = polarX(cylX(9, -14, 14, { seg: 24 }).apply(M4.mul(M4.t(4.7, R * 0.34, 0), M4.rz(Math.PI / 2), M4.ry(Math.PI / 2))), 6);
  const press = revolve([[9.4, R * 0.6], [9.4, R + 1], [17, R + 1], [22, R * 0.86], [17, R * 0.62]], 96), cover = revolve([[2, R + 6], [2, R + 17], [5, R + 17], [5, R + 8], [30, R - 4], [36, R * 0.8], [36, R * 0.58], [33.6, R * 0.58], [33.6, R * 0.79], [28, R - 7], [2, R + 5]], 96);
  const fingers = []; const n = 18; for (let k = 0; k < n; k++) { const a = (k * TAU) / n, q = (r, d) => [r * Math.cos(a + d), r * Math.sin(a + d)]; fingers.push(toX(extrude(poly.ccw([q(R * 0.84, -0.155), q(R * 0.84, 0.155), q(R * 0.52, 0.14), q(R * 0.27, 0.15), q(R * 0.27, -0.15), q(R * 0.52, -0.14)]), 2.2))); }
  return { disc: merge(plate), lining: merge(lin), springs: sp, press, cover: merge(cover, polarX(bolt(7, 0).apply(M4.rz(Math.PI)).at(5, R + 12, 0), 9)), fingers: merge(fingers).at(27, 0, 0) };
}
export { M4, gear, shaft, rod, sphere, sweep, v3, lerp, box, bolt, cylX, polarX, revolve, merge, extrude, poly };
