// Parametric V-engine internals. Everything that moves is built from src/garage/engine-math.js, the
// same equations the live animation uses. Vehicle frame; the crank axis is y = 0, z = e.crankZ.
// Node and instance names are what src/garage/engine-kin.js drives:
//   nodes  crank · cam:<R|L>:<in|ex> · spr:<…> (phaser + sprocket) · idler:<name> …
//   insts  rod, rodbolt, piston, ring, pin · valve:in/ex, retainer:in/ex, spring:in/ex, follower:in/ex · chain:<name>:<a|b>
import * as THREE from 'three';
import { DEG, Geo, M4, TAU, bolt, box, clamp, cylX, extrude, gear, lerp, merge, polarX, poly, revolve, rod, shaft, smooth, sphere, spring, sweep, v3 } from './geo.mjs';
import * as S from './sdf.mjs';
import { chainLoop, engineMath, loop, sprocketR, toothPhase } from '../../src/garage/engine-math.js';

export class Engine {
  constructor(sc, spec) {
    this.sc = sc; this.e = spec; this.m = engineMath(spec); this.zc = spec.crankZ; this.b = spec.beta * DEG;
    sc.extra.engine = spec.id; sc.extra.chains = sc.extra.chains || {}; sc.extra.belts = sc.extra.belts || {}; sc.extra.shafts = sc.extra.shafts || {};
  }
  // bank (x, w, u) → vehicle matrix; for the left bank it mirrors
  B(side) { const c = Math.cos(this.b), s = Math.sin(this.b), m = new THREE.Matrix4(); m.set(1, 0, 0, 0, 0, side * c, side * s, 0, 0, -s, c, this.zc, 0, 0, 0, 1); return m; }
  p(side, x, w, u) { const [y, z] = this.m.toYZ(side, w, u); return [x, y, z + this.zc]; }
  // bank-local distance function → vehicle frame
  inB(f, side) { const c = Math.cos(this.b), s = Math.sin(this.b), zc = this.zc; const g = (x, y, z) => { const q = side * y, h = z - zc; return f(x, q * c - h * s, q * s + h * c); }; if (f.bs) { const b = f.bs, q = this.p(side, b[0], b[1], b[2]); g.bs = [...q, b[3]]; } return g; }
  part(id, name, cat, desc, o = {}) { return this.sc.part(id, { name, cat, desc, aoGroup: o.ao || 'engine', ...o }); }
  // valve-frame axes in 3D for one bank: origin at the closed tip; X' = e × a keeps it right-handed
  vf(side, kind) {
    const F = this.m.valveFrame(kind), T = ([w, u]) => { const [y, z] = this.m.toYZ(side, w, u); return [0, y, z]; }, a = T(F.a), e = T(F.e), X = v3.cross(e, a);
    const q = (x) => { const t = T(F.tip); return [x, t[1], t[2] + this.zc]; }; return { F, a, e, X, tip: q, mat: (x, ex = 0, ay = 0, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot), E = v3.add(v3.mul(e, c), v3.mul(a, s)), A = v3.add(v3.mul(e, -s), v3.mul(a, c)), o = v3.add(q(x), v3.add(v3.mul(e, ex), v3.mul(a, ay))); return new THREE.Matrix4().set(X[0], E[0], A[0], o[0], X[1], E[1], A[1], o[1], X[2], E[2], A[2], o[2], 0, 0, 0, 1); } };
  }
  valveXs(c, kind) { const d = this.e.valve[kind].dx; return [c.x - d, c.x + d]; }

  // ------------------------------------------------------------------ crankshaft, rods, pistons
  crankTrain(o = {}) {
    const { e, m } = this, r = e.stroke / 2, K = e.crank, pp = e.boxer ? e.pinPitch : e.pitch, half = pp / 2, shapes = [], n = m.pins.length;
    const x0 = m.pins[0].x, mains = Array.from({ length: n + 1 }, (_, k) => x0 - half + k * pp); this.mains = mains;
    for (const x of mains) shapes.push(S.cyl([x - K.mainW / 2 - 4, 0, 0], [x + K.mainW / 2 + 4, 0, 0], K.main / 2, 1));
    m.pins.forEach((p) => {
      const a = p.psi[0] * DEG, d = [0, -Math.sin(a), Math.cos(a)], h = [0, Math.cos(a), Math.sin(a)], c = [p.x, d[1] * r, d[2] * r];
      shapes.push(S.cyl([p.x - K.pinHalf - 3, c[1], c[2]], [p.x + K.pinHalf + 3, c[1], c[2]], K.pin / 2, 1));
      for (const s of [-1, 1]) {
        const xa = p.x + s * K.pinHalf, xb = p.x + s * (half - K.mainW / 2), xm = (xa + xb) / 2, w = Math.abs(xb - xa);
        const f2 = (v, q) => { // v along the throw, q across
          const t = clamp(v / r, -0.05, 1), arm = Math.hypot(v - r * t, q) - lerp(K.main / 2 + 9, K.pin / 2 + 8, t);
          const R = K.cwR, A = (K.cwA || 60) * DEG, an = Math.abs(Math.atan2(q, -v)), rr = Math.hypot(v, q), sec = Math.max(rr - R, (an - A) * Math.max(rr, 20) * 0.9, v + 4);
          const kk = 14, g = kk - Math.abs(arm - sec); return Math.min(arm, sec) - (g > 0 ? (g * g) / (4 * kk) : 0);
        };
        const web = (x, y, z) => { const q = f2(y * d[1] + z * d[2], y * h[1] + z * h[2]) + 3, u = Math.abs(x - xm) - w / 2 + 3; const i = q > 0 ? q : 0, j = u > 0 ? u : 0; return Math.min(Math.max(q, u), 0) + Math.sqrt(i * i + j * j) - 3; };
        web.bs = [xm, 0, 0, Math.max(K.cwR, r + K.pin / 2 + 10) + 6]; shapes.push(web);
      }
    });
    const xf = K.front, xr = K.rear; if (K.flip) shapes.push(S.cyl([mains[n], 0, 0], [xr, 0, 0], K.snout, 1.5), S.cyl([xf + 12, 0, 0], [mains[0], 0, 0], K.main / 2, 1), S.cyl([xf, 0, 0], [xf + 14, 0, 0], K.flange || 46, 2)); else shapes.push(S.cyl([xf, 0, 0], [mains[0], 0, 0], K.snout, 1.5), S.cyl([mains[n], 0, 0], [xr - 12, 0, 0], K.main / 2, 1), S.cyl([xr - 14, 0, 0], [xr, 0, 0], K.flange || 46, 2));
    const holes = [...mains.slice(0, -1).flatMap((x) => [S.cyl([x, -60, 0], [x, 60, 0], 3.4), S.cyl([x, 0, -60], [x, 0, 60], 3.4)]), ...m.pins.flatMap((p) => { const a = p.psi[0] * DEG, d = [-Math.sin(a), Math.cos(a)]; return [S.cyl([p.x - 10, d[0] * r, d[1] * r], [p.x - 10, d[0] * (r + 50), d[1] * (r + 50)], 3), S.cyl([p.x + 10, d[0] * r, d[1] * r], [p.x + 10, d[0] * (r + 50), d[1] * (r + 50)], 3)]; }), ...m.pins.flatMap((p, k) => { const a = p.psi[0] * DEG, d = [Math.sin(a), -Math.cos(a)]; return k % 1 === 0 ? [S.cyl([p.x - half, d[0] * (K.cwR - 15), d[1] * (K.cwR - 15)], [p.x + half, d[0] * (K.cwR - 15), d[1] * (K.cwR - 15)], 7)] : []; })];
    const R = Math.max(K.cwR, r + K.pin / 2 + 10) + 5, g = S.mesh(S.sub(S.union(...shapes), ...holes), { min: [xf - 4, -R, -R], max: [xr + 4, R, R], h: 2.2, err: 0.1, name: 'crank' });
    const jour = S.union(...mains.map((x) => S.cyl([x - K.mainW / 2 - 3, 0, 0], [x + K.mainW / 2 + 3, 0, 0], K.main / 2)), ...m.pins.map((p) => { const a = p.psi[0] * DEG; return S.cyl([p.x - K.pinHalf, -Math.sin(a) * r, Math.cos(a) * r], [p.x + K.pinHalf, -Math.sin(a) * r, Math.cos(a) * r], K.pin / 2); }));
    const [web, bright] = splitOn(g, jour, 0.35);
    const P = this.part('crankshaft', 'Crankshaft', 'bottom', o.crankText || 'Turns the pistons’ push into rotation.', { facts: o.crankFacts, engExplode: [0, 0, -240, 0.2], priority: 1, ao: 'moving' });
    P.node('crank', M4.t(0, 0, this.zc)); P.add(web, 'forged', { node: 'crank' }).add(bright, 'ground', { node: 'crank' });
    this.crankPart = P;

    // connecting rod: big end at the origin, small end at +Z
    const L = e.rod, bw = e.rodW / 2, bR = K.pin / 2 + (e.rodEnd || 10.5), sR = e.pinD / 2 + 6.5, sw = Math.min(bw, 10.5);
    const beamHW = (z) => lerp(16.5, 11, clamp((z - 20) / (L - 40), 0, 1));
    const ibeam = (x, y, z) => { const hw = beamHW(z), q = Math.max(Math.abs(y) - hw, Math.abs(x) - 8.2, -z, z - L), pocket = Math.max(Math.abs(y) - hw + 4.5, 3.2 - Math.abs(x), bR + 6 - z, z - (L - sR - 7)); return Math.max(q, -pocket); };
    const rb = S.sub(S.smin(5, S.cyl([-bw, 0, 0], [bw, 0, 0], bR, 1.2), S.cyl([-sw, 0, L], [sw, 0, L], sR, 1), ibeam, ...[-1, 1].map((q) => S.box([0, q * (K.pin / 2 + 7), 0], [e.rodW * 0.86, 15, 46], 3))), S.cyl([-30, 0, 0], [30, 0, 0], K.pin / 2 + 1.6), S.cyl([-30, 0, L], [30, 0, L], e.pinD / 2), S.box([0, 0, 0], [80, 90, 0.7]));
    const rg = S.mesh(rb, { min: [-bw - 2, -bR - 14, -bR - 4], max: [bw + 2, bR + 14, L + sR + 3], h: 1.25, err: 0.06, name: 'rod' });
    const rb2 = merge(...[-1, 1].map((q) => bolt(8.5, 0, { head: 'socket' }).apply(M4.mul(M4.t(0, q * (K.pin / 2 + 7), -23), M4.ry(-Math.PI / 2)))), ...[-1, 1].map((q) => rod([0, q * (K.pin / 2 + 7), -23], [0, q * (K.pin / 2 + 7), 27], 4.2, { seg: 14 })));
    const shell = revolve([[-bw + 0.6, K.pin / 2 + 0.1], [bw - 0.6, K.pin / 2 + 0.1], [bw - 0.6, K.pin / 2 + 1.8], [-bw + 0.6, K.pin / 2 + 1.8]], 40);
    const ids = Object.keys(m.cyl).map(Number), rodM = ids.map((id) => this.rodMat(m.cyl[id], 0)), pm = ids.map((id) => this.pistonMat(m.cyl[id], 0));
    this.part('rods', 'Connecting rods', 'bottom', o.rodText || 'Link each piston to the crankshaft.', { facts: o.rodFacts, engExplode: [0, 0, -120, 0.15], priority: 1, ao: 'moving', anchor: this.anchorOf(rodM[0], [0, 0, L * 0.5]) })
      .inst('rod', rg, o.rodMat || 'forged', rodM).inst('rodbolt', rb2, 'blackSteel', rodM).inst('rodshell', shell, 'bronze', rodM);

    // piston: pin at the origin, crown towards +Z, pin along X
    const Rb = e.bore / 2 - 0.12, ch = e.ch, dome = e.dome || 2.5, zr = [ch - 5.2, ch - 10.6, ch - 16.4], hr = [1.2, 1.2, 2.4], sk = -(e.skirt || 20);
    const cut = [...['in', 'ex'].flatMap((k) => { const F = m.valveFrame(k), v = e.valve[k], hz = F.head[1] - (r + L); return [-v.dx, v.dx].map((dx) => S.cyl([dx, F.head[0] - F.a[0] * (e.pocket || 4), hz - F.a[1] * (e.pocket || 4) - 2.4], [dx, F.head[0] + F.a[0] * 30, hz + F.a[1] * 30], v.d / 2 + 1.6)); })];
    const crown = S.sub(S.sub((x, y, z) => { const q = Math.hypot(x, y), top = ch + dome * (1 - Math.min(1, Math.abs(y) / (Rb * 0.8))) - (q > Rb - 1 ? (q - Rb + 1) : 0); return Math.max(q - Rb, (z - top) * 0.97, zr[0] + 0.6 + 0.6 - z); }, ...cut), S.cyl([0, 0, -50], [0, 0, ch - (e.crownT || 7)], Rb - 6, 4));
    const cg = S.mesh(crown, { min: [-Rb - 2, -Rb - 2, zr[0] - 1], max: [Rb + 2, Rb + 2, ch + dome + 2], h: 1.3, err: 0.05, name: 'crown' });
    const land = [[zr[0] + 1.25, Rb], [zr[0] + 0.6, Rb], [zr[0] + 0.6, Rb - 3], [zr[0] - 0.6, Rb - 3], [zr[0] - 0.6, Rb], [zr[1] + 0.6, Rb], [zr[1] + 0.6, Rb - 3], [zr[1] - 0.6, Rb - 3], [zr[1] - 0.6, Rb], [zr[2] + 1.2, Rb], [zr[2] + 1.2, Rb - 3], [zr[2] - 1.2, Rb - 3], [zr[2] - 1.2, Rb], [zr[2] - 3, Rb], [zr[2] - 3, Rb - 7], [zr[0] + 1.25, Rb - 7]];
    const lands = revolve(land, 72).apply(M4.ry(-Math.PI / 2)), zs = zr[2] - 2.6;
    const skirt = S.sub(S.smin(3, S.inter((x, y, z) => Math.hypot(x, y) - Rb, (x, y, z) => Math.max(z - zs, sk + Math.pow(Math.abs(x) / 26, 4) * 8 - z), (x, y) => Math.max(Math.abs(x) - 27, 26.5 - Math.abs(y) - 0)), ...[-1, 1].map((q) => S.smin(3, S.cyl([q * 13, 0, 0], [q * 27, 0, 0], e.pinD / 2 + 5.5, 1.5), S.box([q * 21, 0, (zs + 2) / 2], [7, 2 * Math.min(30, Rb - 10), zs + 2 + 6], 2))), S.inter((x, y, z) => Math.hypot(x, y) - Rb + 0.4, (x, y, z) => Math.max(z - zs, zs - 4 - z))), (x, y, z) => Math.max(Math.hypot(x, y) - Rb + 4.2, z - zs + 4, Math.abs(x) - 12), S.cyl([-60, 0, 0], [60, 0, 0], e.pinD / 2));
    const sg = S.mesh(skirt, { min: [-Rb - 2, -Rb - 2, sk - 2], max: [Rb + 2, Rb + 2, zs + 2], h: 1.3, err: 0.06, name: 'skirt' });
    const rings = merge(...zr.map((z, k) => revolve([[z - hr[k] / 2, Rb - 2.6], [z + hr[k] / 2, Rb - 2.6], [z + hr[k] / 2, Rb + 0.1], [z - hr[k] / 2, Rb + 0.1]], 72))).apply(M4.ry(-Math.PI / 2));
    const pin = cylX(e.pinD / 2 - 0.05, -(e.pinL || 27), e.pinL || 27, { bore: e.pinD / 2 - 4.5, c: 0.8, seg: 36 });
    this.part('pistons', 'Pistons', 'bottom', o.pistonText || 'Each piston seals its cylinder with three rings and takes the push of combustion.', { facts: o.pistonFacts, priority: 1, ao: 'moving', anchor: this.anchorOf(pm[0], [0, 0, ch]), engExplode: [0, 0, 0, 0.1] })
      .inst('piston', merge(cg, lands.shade(30), sg), o.pistonMat || 'machined', pm).inst('ring', rings, 'darkSteel', pm).inst('pin', pin, 'ground', pm);
    this.ids = ids;
    return this;
  }
  anchorOf(m, p) { const e = m.elements; return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]]; }
  // local Z along the rod / bank, X along the crank axis
  axisM(o, z) { const x = [1, 0, 0], y = v3.cross(z, x); return new THREE.Matrix4().set(x[0], y[0], z[0], o[0], x[1], y[1], z[1], o[1], x[2], y[2], z[2], o[2], 0, 0, 0, 1); }
  rodMat(c, th) { const [y, z] = this.m.pinYZ(c, th), s = this.m.slider(c, th), [py, pz] = this.m.toYZ(c.side, 0, s.pin); return this.axisM([c.x, y, z + this.zc], v3.norm([0, py - y, pz - z])); }
  pistonMat(c, th) { const s = this.m.slider(c, th), [py, pz] = this.m.toYZ(c.side, 0, s.pin), [by, bz] = this.m.toYZ(c.side, 0, 1); return this.axisM([c.x, py, pz + this.zc], [0, by, bz]); }

  // ------------------------------------------------------------------ valves, springs, followers, cams
  valvetrain(o = {}) {
    const { e, m } = this, cylL = Object.values(m.cyl), dir = e.cam.dir;
    for (const kind of ['in', 'ex']) {
      const v = e.valve[kind], F = m.valveFrame(kind), f = v.follower, nice = kind === 'in' ? 'Intake' : 'Exhaust', R = v.d / 2, L = v.len, rs = v.stem / 2;
      const pr = [[0, 0], [0.6, 0], [0.6, R - 2.2], [0, R - 1.2], [0, R - 0.4], [1.2, R], [2.6, R], [4.4, R - 1.9]]; for (let k = 1; k <= 9; k++) { const t = k / 9; pr.push([4.4 + t * 17, lerp(R - 1.9, rs, 1 - Math.pow(1 - t, 2.5))]); } pr.push([L - 0.6, rs], [L, rs - 0.6], [L, 0]);
      const vg = revolve(pr, 40), seat = L - (v.springSeat || 46), top = L - 6.5, sl = top - 3 - seat;
      const ret = merge(revolve([[top - 4.5, rs], [top - 4.5, 7], [top - 2.4, 8.5], [top - 2.4, (v.springR || 11.5) + 2.3], [top, (v.springR || 11.5) + 2.3], [top + 0.6, 7.5], [top + 0.6, rs]], 40));
      const sp = spring({ R: v.springR || 11.5, wire: v.springW || 3.4, coils: v.coils || 7, len: sl, seg: 12, perTurn: 26, ovality: v.oval || 1 }).at(seat + 1, 0, 0);
      const mats = { v: [], f: [], p: [] };
      for (const c of cylL) for (const x of this.valveXs(c, kind)) { const V = this.vf(c.side, kind); mats.v.push(M4.mul(V.mat(x), new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, -L, 0, 0, 0, 1))); mats.f.push(V.mat(x, f.D, f.hp, 0)); mats.p.push(V.mat(x, f.D, f.hp, 0)); }
      // (instance X axis = valve axis a, origin at the head)
      const q = kind === 'in' ? -1 : 1;
      this.part(`valves-${kind}`, `${nice} valves`, 'valvetrain', o[`valve_${kind}`] || `${nice} valves, two per cylinder.`, { facts: { Count: String(mats.v.length), Head: `${v.d} mm`, Lift: `${v.lift} mm`, ...(o.valveFacts || {}) }, priority: 1, ao: 'moving', engExplode: [0, 0, 150, 0.25], anchor: this.anchorOf(mats.v[0], [L * 0.3, 0, 0]) })
        .inst(`valve:${kind}`, vg, o.valveMat || 'titanium', mats.v);
      this.part('springs', 'Valve springs', 'valvetrain', o.springText || 'Close the valves and keep the followers on the cams.', { facts: { Count: String(mats.v.length * 2) }, ao: 'moving', engExplode: [0, 0, 210, 0.3], anchor: this.anchorOf(mats.v[0], [seat + 14, 0, 0]) })
        .inst(`spring:${kind}`, sp, 'spring', mats.v).inst(`retainer:${kind}`, ret, o.retMat || 'aluminium', mats.v);
      // finger follower, pivot at the origin; local axes x', e, a
      const bk = f.type === 'bucket', ex = -f.D, ey = -f.hp, wd = f.w || 11; let fg, roll = null;
      if (bk) { // bucket tappet about local z, valve tip at the origin; with two-stage lift an inner and an outer cup
        const B = f.dia / 2, up = (g) => g.apply(M4.ry(-Math.PI / 2)), two = !!v.low, ri = f.inner || 12; const skirt = f.len || 24, r0 = two ? ri + 0.25 : 0;
        fg = up(revolve(two ? [[f.hb - skirt, B - 1.6], [f.hb - skirt, B - 0.4], [f.hb - skirt + 0.6, B], [f.hb - 0.8, B], [f.hb, B - 0.8], [f.hb, r0], [f.hb - skirt * 0.62, r0], [f.hb - skirt * 0.62, r0 + 1.8], [f.hb - 5, r0 + 1.8], [f.hb - 5, B - 1.6]] : [[f.hb - skirt, B - 1.6], [f.hb - skirt, B - 0.4], [f.hb - skirt + 0.6, B], [f.hb - 0.8, B], [f.hb, B - 0.8], [f.hb, 0], [0, 0], [0, 6], [1.5, 7.5], [f.hb - 5, 7.5], [f.hb - 4, B - 1.6]], 56));
        if (two) roll = merge(up(revolve([[0, 0], [0, 6], [1, ri - 1.2], [1, ri], [f.hb - 0.7, ri], [f.hb, ri - 0.7], [f.hb, 0]], 48)), cylX(2.6, -ri - 5, ri + 5, { c: 0.4, seg: 20 }).at(0, 0, f.hb - skirt * 0.36));
      } else if (f.type === 'roller') {
        const c0 = [f.q - f.D, f.hr - f.hp]; const body = S.sub(S.smin(3, S.beam([0, 0.5, 1.5], [0, c0[0], c0[1] - 1], wd + 5, 10, 3, [0, 0, 1]), S.beam([0, c0[0], c0[1] - 1], [0, ex, ey + 4], wd + 3, 9, 3, [0, 0, 1], wd - 3, 7), S.sphere([0, 0, 0], 8.2), S.cyl([-5, ex, ey + 6], [5, ex, ey + 6], 6)), S.cyl([-wd / 2 - 0.3, c0[0], c0[1]], [wd / 2 + 0.3, c0[0], c0[1]], f.r + 1), S.sphere([0, 0, -1.2], 5.6), S.box([0, 0, -9], [30, 24, 12]));
        fg = S.mesh(body, { min: [-wd, ex - 9, Math.min(-9, ey - 6)], max: [wd, 11, c0[1] + 9], h: 0.9, err: 0.05, name: 'follower' });
        roll = merge(cylX(f.r, -wd / 2 + 0.4, wd / 2 - 0.4, { bore: 3.4, c: 0.5, seg: 40 }), cylX(3.3, -wd / 2 - 3.2, wd / 2 + 3.2, { seg: 18 })).at(0, c0[0], c0[1]);
      } else {
        const pad = S.inter(S.cyl([-wd / 2, f.q - f.D, f.hr - f.hp], [wd / 2, f.q - f.D, f.hr - f.hp], f.r), (x, y, z) => Math.max(ex - 5 - y, y - (ex + f.q + 9), (f.hr - f.hp + f.r) - 9 - z));
        fg = S.mesh(S.sub(S.smin(3.5, pad, S.beam([0, 0, 1], [0, ex + 6, ey + 4.5], 9, 9, 2.5, [0, 0, 1], wd - 1, 8), S.sphere([0, 0, 0.5], 7)), S.sphere([0, 0, -1], 4.6), S.box([0, ex, ey - 7], [30, 26, 14])), { min: [-wd, ex - 8, -9], max: [wd, 10, f.hr - f.hp + f.r + 3], h: 0.9, err: 0.05, name: 'follower' });
      }
      const FP = this.part('followers', o.followerName || 'Finger followers', 'valvetrain', o.followerText || 'Each cam lobe presses a finger that pushes the valve open.', { facts: { Count: String(mats.v.length * 2), ...(o.followerFacts || {}) }, ao: 'moving', engExplode: [0, 0, 260, 0.35], priority: 2, anchor: this.anchorOf(mats.f[0], [0, ex / 2, 6]) });
      FP.inst(`follower:${kind}`, fg, o.followerMat || 'blackSteel', mats.f); if (roll) FP.inst(bk ? `tappet:${kind}` : `roller:${kind}`, roll, 'ground', mats.f);
      if (!bk) { const post = merge(sphere(4.4, [0, 0, -1], 18), revolve([[-26, 0], [-26, 5.6], [-6, 5.6], [-5, 3.4], [-2, 3.4], [-2, 0]], 24).apply(new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1)));
      this.part('pivots', o.pivotName || 'Follower pivots', 'valvetrain', o.pivotText || 'Ball-headed posts the followers rock on.', { ao: 'moving', engExplode: [0, 0, 190, 0.3], priority: 3, anchor: this.anchorOf(mats.p[0], [0, 0, -10]) }).inst(`pivot:${kind}`, post, 'steel', mats.p, { dynamic: false }); }
      // camshafts
      const lw = f.lobeW || 12;
      for (const b of e.banks) {
        const sg = b.side * dir, prof = m.lobe(kind, sg, 120), O = m.camCentre(kind), key = `${b.side > 0 ? 'R' : 'L'}:${kind}`, cy = b.cyl.map((id) => m.cyl[id]), xA = e.cam.frontAbs ?? b.x0 + e.cam.front, xZ = e.cam.rearAbs ?? cy[cy.length - 1].x + e.cam.rear, geo = [];
        const P = this.p(b.side, 0, ...O), frame = this.B(b.side).clone().setPosition(0, 0, 0);
        for (const c of cy) for (const x of this.valveXs(c, kind)) { const a = -sg * m.camPeak(c, kind) * DEG, ca = Math.cos(a), sa = Math.sin(a), one = (pr, lw, x) => { const pts = poly.ccw(pr.map(([w, u]) => [w * ca - u * sa, w * sa + u * ca])); geo.push(extrude(pts, lw, { bevel: 0.5 }).apply(new THREE.Matrix4().set(0, 0, 1, x - lw / 2, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)).apply(frame)); }; if (v.low && bk) { const sw = f.sideW || 5, mw = f.midW || 9; one(prof, sw, x - (mw + sw) / 2 - 0.6); one(prof, sw, x + (mw + sw) / 2 + 0.6); one(m.lobe(kind, sg, 120, m.lowV(v, x < c.x ? 0 : 1)), mw, x); } else one(prof, lw, x); }
        const rc = v.base - 3.2, steps = [[xA, xZ, rc]], core = [shaft(steps, { bore: 7, seg: 36 })]; cy.forEach((c) => core.push(cylX(v.base - 0.6, c.x - 6, c.x + 6, { c: 0.6, seg: 40 }))); core.push(cylX(v.base + 1.5, xA + 2, xA + 6, { c: 0.5, seg: 40 }), cylX(v.base + 1.5, xA + 15, xA + 19, { c: 0.5, seg: 40 }));
        const camP = this.part(`cam-${b.side > 0 ? 'r' : 'l'}-${kind}`, `${nice} camshaft, ${b.side > 0 ? 'right' : 'left'} bank`, 'valvetrain', o.camText || 'Turns once for every two turns of the crank; ten lobes open its valves in firing order.', { facts: { Speed: 'half crank speed', Lobes: String(cy.length * 2) }, priority: kind === 'in' ? 2 : 2, ao: 'moving', engExplode: [0, 0, 330, 0.4] });
        camP.node(`cam:${key}`, M4.t(0, P[1], P[2])); camP.add(merge(geo).shade(24), 'ground', { node: `cam:${key}` }).add(core, o.camMat || 'steel', { node: `cam:${key}` });
      }
    }
    return this;
  }
  camAt(side, kind) { return this.p(side, 0, ...this.m.camCentre(kind)); } // vehicle (0, y, z)

  // ------------------------------------------------------------------ chains
  // wheels in vehicle-side coordinates (y, z relative to the crank axis, right-hand bank); mirror for side -1
  chain(name, { x, wheels, pitch = 8, side = 1, width = 10, part, wheelDir = 1, tpr, linkH = 0.95, mats = ['steel', 'darkSteel'], duplex = false }) {
    const L = chainLoop(wheels, pitch), P = part, h = pitch * linkH / 2 * 1.05, outl = (r) => poly.hullOfCircles([[0, 0, r], [pitch, 0, r]], 10), rR = pitch * 0.3;
    // link along local +X from roller to roller, plates across X_vehicle (local Z)
    const plate = (z, t) => extrude(outl(h), t).at(0, 0, z), W = width / 2;
    const inner = merge(plate(-W + 1.8, 1.4), plate(W - 3.2, 1.4), ...[0, pitch].map((a) => extrude(poly.circle(rR, 12), width - 6.4).at(a, 0, -W + 3.2))), outer = merge(plate(-W + 0.2, 1.4), plate(W - 1.6, 1.4), ...[0, pitch].map((a) => extrude(poly.circle(rR * 0.55, 10), width).at(a, 0, -W)));
    const M = (k) => this.linkMat(L, x, side, k * L.pitch); const A = [], B = []; for (let k = 0; k < L.N; k++) (k % 2 ? B : A).push(M(k)); void duplex;
    P.inst(`chain:${name}:a`, inner, mats[0], A, { crease: 40 }).inst(`chain:${name}:b`, outer, mats[1], B, { crease: 40 });
    this.sc.extra.chains[name] = { x, side, pitch: L.pitch, N: L.N, wheels: L.wheels.map((w) => ({ c: w.c.map((v) => +v.toFixed(4)), r: w.r, out: w.out || undefined })), dir: wheelDir, tpr };
    return L;
  }
  linkMat(L, x, side, s) { const a = L.at(s), b = L.at(s + L.pitch), y0 = a[0] * side, y1 = b[0] * side, dy = y1 - y0, dz = b[1] - a[1], l = Math.hypot(dy, dz), ux = [0, dy / l, dz / l], w = [1, 0, 0], v = v3.cross(w, ux); return new THREE.Matrix4().set(ux[0], v[0], w[0], x, ux[1], v[1], w[1], y0, ux[2], v[2], w[2], a[1] + this.zc, 0, 0, 0, 1); }
  // sprocket about X centred on x = 0; a tooth gap sits at angle 0 (y axis)
  sprocket(z, pitch, w, { bore = 10, web = null, holes = 0 } = {}) {
    const R = sprocketR(z, pitch), rr = pitch * 0.31, ra = R + pitch * 0.28, pts = [], st = TAU / z;
    for (let k = 0; k < z; k++) { const c = k * st; for (let j = -4; j <= 4; j++) { const a = Math.PI + (j / 4) * 1.12; const px = R + rr * Math.cos(a), py = rr * Math.sin(a); const q = Math.atan2(py, px), l = Math.hypot(px, py); pts.push([l * Math.cos(c + q), l * Math.sin(c + q)]); } pts.push([ra * Math.cos(c + st * 0.42), ra * Math.sin(c + st * 0.42)], [ra * Math.cos(c + st * 0.58), ra * Math.sin(c + st * 0.58)]); }
    const hl = [poly.circle(bore, 40)]; if (holes) for (let k = 0; k < holes; k++) hl.push(poly.circle((R - bore) * 0.24, 20, ((R - 5 + bore) / 2) * Math.cos((k * TAU) / holes), ((R - 5 + bore) / 2) * Math.sin((k * TAU) / holes)));
    void web; return extrude(pts, w, { holes: hl, bevel: 0.6 }).apply(new THREE.Matrix4().set(0, 0, 1, -w / 2, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1));
  }
  phase(L, i, side) { return side > 0 ? toothPhase(L, i) : Math.PI - toothPhase(L, i); }
  // vane-type phaser about X, body from x = 0 to w, with its sprocket plane at x = sx
  phaser(R, w) {
    const ribs = []; for (let k = 0; k < 4; k++) ribs.push(k);
    return { body: merge(revolve([[0, 14], [0, R - 3], [1.5, R], [w - 1.5, R], [w, R - 3], [w, 14]], 72), ...[0].map(() => polarX(box(w + 0.6, R * 0.68, 0, 1.6, R * 0.34, R * 0.5, 2), 4))), bolts: polarX(bolt(6, 0, { head: 'socket' }).apply(M4.rz(Math.PI)).at(w + 1, R * 0.8, 0), 4, Math.PI / 4), centre: merge(bolt(12, 0).apply(M4.rz(Math.PI)).at(w + 1, 0, 0), cylX(13, w - 1, w + 2, { c: 0.8 })) };
  }

  // ------------------------------------------------------------------ castings
  // f = casting, cut = volume removed for the cutaway view (or null), machined = [{ f, mat }] surfaces to refinish
  cast(part, f, { min, max, h = 3, err = 0.22, mat = 'castAl', cut = null, machined = [], section = 'sectionRed', name = '', edge = undefined }) {
    const doOne = (g0, tag) => {
      let rest = g0; if (tag === 'cut' && cut) { const [a, b] = S.splitBySurface(rest, cut, h * 0.35); rest = a; if (b.i.length) part.add(b, section, { tag, edge }); }
      for (const q of machined) { const [a, b] = splitOn(rest, q.f, q.eps ?? h * 0.22, q.neg !== false); rest = a; if (b.i.length) part.add(b, q.mat, { tag, edge }); }
      part.add(rest, mat, { tag, edge });
    };
    doOne(S.mesh(f, { min, max, h, err, name }), cut ? 'full' : null);
    if (cut) doOne(S.mesh(S.sub(f, cut), { min, max, h, err, name: name + ' cut' }), 'cut');
    return part;
  }
}
// faces lying on the surface of f: neg = bores (surface looks into the shape's volume)
export function splitOn(g, f, eps = 0.4, neg = false) {
  const p = g.p, n = g.n, A = [], B = [];
  for (let t = 0; t < g.i.length; t += 3) { let on = true, cx = 0, cy = 0, cz = 0; for (let q = 0; q < 3 && on; q++) { const k = g.i[t + q] * 3; cx += p[k]; cy += p[k + 1]; cz += p[k + 2]; if (Math.abs(f(p[k], p[k + 1], p[k + 2])) > eps) on = false; } if (on) { cx /= 3; cy /= 3; cz /= 3; const k = g.i[t] * 3, gr = S.grad(f, cx, cy, cz, 0.05), d = n[k] * gr[0] + n[k + 1] * gr[1] + n[k + 2] * gr[2]; on = Math.abs(d) > 0.75; } (on ? B : A).push(g.i[t], g.i[t + 1], g.i[t + 2]); } void neg;
  const pickI = (I) => { const map = new Map(), P = [], N = [], O = []; for (const v of I) { let m = map.get(v); if (m === undefined) { m = P.length / 3; P.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); N.push(n[v * 3], n[v * 3 + 1], n[v * 3 + 2]); map.set(v, m); } O.push(m); } return new Geo(P, O, N); };
  return [pickI(A), pickI(B)];
}
// gears: phase of the driven gear so that its teeth mesh. pa = phase of the driver, g = direction of the
// line of centres driver → driven (rad, in the y→z plane)
export const meshPhase = (pa, za, zb, g) => { const t = ((g - pa) * za) / TAU, f = t - Math.floor(t); return g + Math.PI - ((0.5 - f) * TAU) / zb; };
export { loop, chainLoop, sprocketR, smooth, sweep };
