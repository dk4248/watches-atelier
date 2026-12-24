import * as THREE from 'three';
import { loop, mod } from './engine-math.js';
import { rotaryOf } from './rotary-math.js';

// Moves a Wankel engine: eccentric shaft, rotors on their eccentrics, apex seals along the housing wall,
// the oil-pump chain, belts, turbochargers and their valves, all from one shaft angle.
//   nodes  crank · crank:* · rotor:<k>[:*] · belt:<id> · turbos and flaps named in the pack's extra
//   insts  apexseal:<k>, apexspring:<k> (three each) · chain:<name>:a|b · beltmark:<name>
const D2R = Math.PI / 180, TAU = Math.PI * 2;

export function createRotaryKin(car, spec) {
  const m = rotaryOf(spec), zc = spec.crankZ, N = car.nodes, X = car.extra, R = new THREE.Matrix4(), inst = (n) => car.insts.get(n)?.mesh;
  const turn = (o, a) => { if (!o) return; o.matrix.multiplyMatrices(o.userData.rest, R.makeRotationX(a)); o.matrixWorldNeedsUpdate = true; };
  const named = (p) => [...N.keys()].filter((k) => k === p || k.startsWith(`${p}:`)).map((k) => N.get(k)), cranks = named('crank'), rotors = m.rotors.map((r, k) => ({ r, o: named(`rotor:${k}`) }));
  const seals = m.rotors.map((r, k) => [`apexseal:${k}`, `apexspring:${k}`].map(inst).filter(Boolean)), chains = Object.entries(X.chains || {}).map(([n, c]) => ({ ...c, L: loop(c.wheels), A: inst(`chain:${n}:a`), B: inst(`chain:${n}:b`), w: c.wheels.map((w, k) => named(`chain:${n}:${k}`)) }));
  const belts = Object.entries(X.belts || {}).map(([n, b]) => ({ ...b, L: loop(b.wheels), im: inst(`beltmark:${n}`), o: b.wheels.map((w) => named(`belt:${w.id}`)) }));
  const put = (im, k, a, b, c, o) => { const e = im.instanceMatrix.array, q = k * 16; e[q] = a[0]; e[q + 1] = a[1]; e[q + 2] = a[2]; e[q + 3] = 0; e[q + 4] = b[0]; e[q + 5] = b[1]; e[q + 6] = b[2]; e[q + 7] = 0; e[q + 8] = c[0]; e[q + 9] = c[1]; e[q + 10] = c[2]; e[q + 11] = 0; e[q + 12] = o[0]; e[q + 13] = o[1]; e[q + 14] = o[2]; e[q + 15] = 1; };
  const x1 = [1, 0, 0], spun = {}; let last = null;

  function update(s) {
    const th = s.theta, t = th * D2R, dt = last === null ? 0 : t - last; last = t;
    for (const o of cranks) turn(o, t);
    for (const { r, o } of rotors) {
      const c = m.centre(r, th), q = m.turn(r, th); for (const n of o) { n.matrix.makeTranslation(0, c[0], c[1]).multiply(n.userData.rest).multiply(R.makeRotationX(q)); n.matrixWorldNeedsUpdate = true; }
      for (let k = 0; k < 3; k++) { const a = q + (k * TAU) / 3, d = m.sealR(a), u = Math.cos(a), v = Math.sin(a), O = [r.x, c[0] + u * d, c[1] + v * d + zc]; for (const im of seals[r.k]) put(im, k, x1, [0, u, v], [0, -v, u], O); }
    }
    for (const im of seals.flat()) im.instanceMatrix.needsUpdate = true;
    for (const c of chains) { // same loop as the timing chains of the other cars
      const p = c.pitch, trav = mod((c.side * c.dir * c.tpr * t) / TAU, c.N) * p; for (let k = 0; k < c.N; k++) { const a = c.L.at(trav + k * p), b = c.L.at(trav + k * p + p), dy = (b[0] - a[0]) * c.side, dz = b[1] - a[1], l = Math.hypot(dy, dz), y = dy / l, z = dz / l; put(k % 2 ? c.B : c.A, k >> 1, [0, y, z], [0, -z, y], x1, [c.x, a[0] * c.side, a[1] + zc]); }
      c.A.instanceMatrix.needsUpdate = c.B.instanceMatrix.needsUpdate = true;
    }
    for (const b of belts) { const tr = b.r0 * t; b.wheels.forEach((w, k) => { for (const o of b.o[k]) turn(o, ((w.out ? -1 : 1) * tr) / w.r); }); if (b.im) { const n = b.im.count; for (let k = 0; k < n; k++) { const q = b.L.at(tr + (k / n) * b.L.len), c = Math.cos(q[2]), v = Math.sin(q[2]); put(b.im, k, x1, [0, c, v], [0, -v, c], [b.x, q[0], q[1] + zc]); } b.im.instanceMatrix.needsUpdate = true; } }
    for (const [n, r] of Object.entries(X.shafts || {})) turn(N.get(n), r * t);
    // turbochargers have no gearing to the engine: their speed follows the gas that reaches them
    for (const [n, q] of Object.entries(X.turbos || {})) { spun[n] = (spun[n] || 0) + dt * q.ratio * (q.floor + (1 - q.floor) * (s[q.by] ?? 0.6)); turn(N.get(n), spun[n]); }
    for (const [n, q] of Object.entries(X.flaps || {})) turn(N.get(n), (s[q.by] ?? 0) * q.deg * D2R);
    for (const n of named('throttle')) turn(n, (s.throttle ?? 0) * 82 * D2R);
  }
  return { m, spec, update, cyl: m.rotors };
}
