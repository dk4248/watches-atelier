import * as THREE from 'three';
import { engineMath, loop, mod } from './engine-math.js';
import { createRotaryKin } from './rotary-kin.js';

// Moves the engine: crank, rods, pistons, cams, followers, valves, springs, gears, chains, belts and pumps,
// all as exact functions of one crank angle. Nothing here is keyframed.

const D2R = Math.PI / 180, TAU = Math.PI * 2;

export function createEngineKin(car, spec) {
  if (spec.rotary) return createRotaryKin(car, spec);
  const m = engineMath(spec), rev = m.rev, zc = spec.crankZ, dir = spec.cam.dir, N = car.nodes, I = car.insts, X = car.extra;
  const cyl = Object.keys(m.cyl).map((k) => m.cyl[k]).sort((a, b) => a.id - b.id);
  const node = (n) => N.get(n), rx = new THREE.Matrix4();
  const spin = (n, a) => { const o = typeof n === 'string' ? node(n) : n; if (!o) return; o.matrix.multiplyMatrices(o.userData.rest, rx.makeRotationX(a)); o.matrixWorldNeedsUpdate = true; };
  const inst = (n) => I.get(n)?.mesh;
  const cranks = [...N.keys()].filter((k) => k === 'crank' || k.startsWith('crank:')).map(node);
  const set = (im, k, a, b, c, o) => { const e = im.instanceMatrix.array, q = k * 16; e[q] = a[0]; e[q + 1] = a[1]; e[q + 2] = a[2]; e[q + 4] = b[0]; e[q + 5] = b[1]; e[q + 6] = b[2]; e[q + 8] = c[0]; e[q + 9] = c[1]; e[q + 10] = c[2]; e[q + 12] = o[0]; e[q + 13] = o[1]; e[q + 14] = o[2]; e[q + 15] = 1; };
  // opposed engines open sideways: extra.split gives mm per instanced set, added outwards on each bank
  const split = X.split || null, push = (name, im, side) => { const d = split && car.split ? split[name] : 0; if (d && im) { const e = im.instanceMatrix.array; for (let k = 0; k < side.length; k++) e[k * 16 + 13] += side[k] * d * car.split; } };
  const done = (im) => { im.instanceMatrix.needsUpdate = true; };

  // --- valves: fixed frames per valve
  const kinds = ['in', 'ex'].map((kind) => {
    const v = spec.valve[kind], F = m.valveFrame(kind), list = [];
    for (const c of Object.values(m.cyl)) for (const x of [c.x - v.dx, c.x + v.dx]) {
      const T = ([w, u]) => { const [y, z] = m.toYZ(c.side, w, u); return [0, y, z]; }, a = T(F.a), e = T(F.e), t = T(F.tip), xx = [e[1] * a[2] - e[2] * a[1], 0, 0];
      list.push({ c, a, e, X: xx, tip: [x, t[1], t[2] + zc] });
    }
    return { kind, v, f: v.follower, list, seat: v.len - (v.springSeat || 46), sl: v.len - 9.5 - (v.len - (v.springSeat || 46)), im: { valve: inst(`valve:${kind}`), spring: inst(`spring:${kind}`), ret: inst(`retainer:${kind}`), fol: inst(`follower:${kind}`), rol: inst(`roller:${kind}`), tap: inst(`tappet:${kind}`) }, low: v.low ? new Uint8Array(list.length) : null };
  });
  const rods = ['rod', 'rodbolt', 'rodshell'].map(inst).filter(Boolean), pist = ['piston', 'ring', 'pin'].map(inst).filter(Boolean);
  const cams = ['R', 'L'].flatMap((b) => ['in', 'ex'].map((k) => ({ cam: node(`cam:${b}:${k}`), spr: node(`spr:${b}:${k}`), k, b }))).filter((q) => q.cam || q.spr);

  // --- chains and belts
  const chains = Object.entries(X.chains || {}).map(([name, c]) => ({ name, ...c, L: loop(c.wheels), A: inst(`chain:${name}:a`), B: inst(`chain:${name}:b`) }));
  const belts = Object.entries(X.belts || {}).map(([name, b]) => ({ name, ...b, L: loop(b.wheels), im: inst(`beltmark:${name}`), nodes: b.wheels.map((w) => node(`belt:${w.id}`)) }));
  function runChain(c, th) {
    const p = c.pitch, trav = mod((c.side * c.dir * c.tpr * th) / TAU, c.N) * p;
    for (let k = 0; k < c.N; k++) {
      const s = trav + k * p, a = c.L.at(s), b = c.L.at(s + p), y0 = a[0] * c.side, dy = b[0] * c.side - y0, dz = b[1] - a[1], l = Math.hypot(dy, dz), uy = dy / l, uz = dz / l;
      const im = k % 2 ? c.B : c.A, q = k >> 1, e = im.instanceMatrix.array, o = q * 16; // columns: along the link, across (w × u), +x
      e[o] = 0; e[o + 1] = uy; e[o + 2] = uz; e[o + 4] = 0; e[o + 5] = -uz; e[o + 6] = uy; e[o + 8] = 1; e[o + 9] = 0; e[o + 10] = 0; e[o + 12] = c.x; e[o + 13] = y0; e[o + 14] = a[1] + zc; e[o + 15] = 1;
    }
    done(c.A); done(c.B);
  }
  const A = [0, 0, 0], B = [1, 0, 0], C = [0, 0, 0], O = [0, 0, 0];

  // s = { theta (deg, any size), throttle 0..1, vvtIn, vvtEx (crank deg) }
  function update(s) {
    const th = s.theta, t = th * D2R, vi = s.vvtIn || 0, ve = s.vvtEx || 0;
    for (const o of cranks) spin(o, rev * t);
    // rods and pistons (columns x, y = z × x, z)
    for (let k = 0; k < cyl.length; k++) {
      const c = cyl[k], [y, z] = m.pinYZ(c, th), q = m.slider(c, th), [py, pz] = m.toYZ(c.side, 0, q.pin), l = Math.hypot(py - y, pz - z);
      C[0] = 0; C[1] = (py - y) / l; C[2] = (pz - z) / l; A[0] = 0; A[1] = C[2]; A[2] = -C[1]; O[0] = c.x; O[1] = y; O[2] = z + zc; for (const im of rods) set(im, k, B, A, C, O);
      const [by, bz] = m.toYZ(c.side, 0, 1); C[1] = by; C[2] = bz; A[1] = bz; A[2] = -by; O[1] = py; O[2] = pz + zc; for (const im of pist) set(im, k, B, A, C, O);
    }
    if (split) { for (const n of ['piston', 'ring', 'pin', 'rod', 'rodbolt', 'rodshell']) push(n, inst(n), cyl.map((c) => c.side)); }
    rods.forEach(done); pist.forEach(done);
    // valve gear
    for (const g of kinds) {
      const vv = g.kind === 'in' ? vi : ve, L = g.v.len; let last = -1, th2 = 0;
      for (let k = 0; k < g.list.length; k++) {
        const q = g.list[k], big = m.valveLift(q.c, g.kind, th, vv), { a, e, X: xx, tip } = q; let h = big;
        if (g.low) { if (big === 0) g.low[k] = (s.throttle ?? 1) < 0.22 && (s.rpm ?? 0) < 4000 && s.rpm !== undefined ? 1 : 0; if (g.low[k]) h = m.valveLiftLow(q.c, g.kind, k & 1, th, vv); } // the tappet changes stage only while it rests
        O[0] = tip[0]; O[1] = tip[1] - a[1] * (L + h); O[2] = tip[2] - a[2] * (L + h); if (g.im.valve) set(g.im.valve, k, a, xx, e, O); if (g.im.ret) set(g.im.ret, k, a, xx, e, O);
        if (g.im.spring) { const f = 1 - h / g.sl; A[0] = 0; A[1] = a[1] * f; A[2] = a[2] * f; const r = -L + g.seat * (1 - f); O[1] = tip[1] + a[1] * r; O[2] = tip[2] + a[2] * r; set(g.im.spring, k, A, xx, e, O); }
        if (g.f.type === 'bucket') { O[1] = tip[1] - a[1] * big; O[2] = tip[2] - a[2] * big; if (g.im.fol) set(g.im.fol, k, xx, e, a, O); if (g.im.tap) { O[1] = tip[1] - a[1] * h; O[2] = tip[2] - a[2] * h; set(g.im.tap, k, xx, e, a, O); } continue; }
        if (h !== last) { th2 = m.follower(g.kind, h).th; last = h; } const cs = Math.cos(th2), sn = Math.sin(th2);
        C[0] = 0; C[1] = e[1] * cs + a[1] * sn; C[2] = e[2] * cs + a[2] * sn; A[0] = 0; A[1] = -e[1] * sn + a[1] * cs; A[2] = -e[2] * sn + a[2] * cs; O[1] = tip[1] + e[1] * g.f.D + a[1] * g.f.hp; O[2] = tip[2] + e[2] * g.f.D + a[2] * g.f.hp;
        if (g.im.fol) set(g.im.fol, k, xx, C, A, O); if (g.im.rol) set(g.im.rol, k, xx, C, A, O);
      }
      if (split) { const sd = g.list.map((q) => q.c.side); push('valve', g.im.valve, sd); push('spring', g.im.spring, sd); push('retainer', g.im.ret, sd); push('follower', g.im.fol, sd); push('follower', g.im.tap, sd); }
      for (const im of Object.values(g.im)) if (im) done(im);
    }
    for (const q of cams) { const v = q.k === 'in' ? vi : -ve; if (q.cam) spin(q.cam, dir * (t / 2 + (v * D2R) / 2)); if (q.spr) spin(q.spr, dir * (t / 2)); }
    for (const c of chains) runChain(c, t);
    for (const b of belts) {
      const tr = rev * b.r0 * t; b.wheels.forEach((w, k) => { if (b.nodes[k]) spin(b.nodes[k], ((w.out ? -1 : 1) * tr) / w.r); });
      if (b.im) { const n = b.im.count; for (let k = 0; k < n; k++) { const q = b.L.at(tr + (k / n) * b.L.len), c = Math.cos(q[2]), s2 = Math.sin(q[2]); A[0] = 0; A[1] = c; A[2] = s2; C[0] = 0; C[1] = -s2; C[2] = c; O[0] = b.x; O[1] = q[0]; O[2] = q[1] + zc; set(b.im, k, B, A, C, O); } done(b.im); }
    }
    // gears and auxiliary shafts: { node: ratio of its speed to the crank }
    for (const [n, r] of Object.entries(X.shafts || {})) spin(n, r * t);
    const thr = (s.throttle ?? 0) * 82 * D2R; for (const n of ['throttle:R', 'throttle:L', 'throttle']) if (N.has(n)) spin(n, thr);
  }
  return { m, spec, update, cyl };
}
