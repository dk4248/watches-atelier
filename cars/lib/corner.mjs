// Assembles one wheel corner from a chassis spec. Moving frames are named "<corner>:<kind>:<part>" and
// driven by src/garage/chassis-kin.js: hub (steer + bump), spin (rolling), link, aarm, coil parts.
import { Geo, M4, box, cylX, lerp, merge, polarX, rod, sphere, sweep, v3, spline, TAU } from './geo.mjs';
import * as S from './sdf.mjs';
import { between, coilover, driveShaft, link } from './running.mjs';

export const mir = (p, s) => [p[0], p[1] * s, p[2]];
// wheel frame: local X = outward, Y = rearward
export const hubFrame = (at, side) => M4.axisX(at, [0, side, 0]).multiply(M4.id()).copy(frame(at, side));
function frame(at, s) { const m = M4.id(); m.set(0, 1, 0, at[0], s, 0, 0, at[1], 0, 0, -s, at[2], 0, 0, 0, 1); return m; }
export const toLocal = (g, m) => g.apply(m.clone().invert());

export function addCorner(sc, id, c, axle, o) {
  const s = c.side, H = frame(c.at, s), W = o.wheel, nice = { fr: 'front right', fl: 'front left', rr: 'rear right', rl: 'rear left' }[id], ex = (x, y, z, d = 0) => [x, y * s, z, d];
  const def = (n, name, desc, e, more = {}) => sc.part(`${n}-${id}`, { name: `${name}, ${nice}`, cat: 'chassis', desc, explode: e, priority: id === 'fl' ? 2 : 3, ...more });
  // wheel + tyre
  const w = def('wheel', 'Wheel', o.text.wheel, ex(0, 760, 0), { facts: W.facts }); w.node(`${id}:hub:wheel`, H).node(`${id}:spin:wheel`, M4.id(), `${id}:hub:wheel`);
  for (const [g, m, turn] of W.meshes) w.add(turn === s ? g.clone().rx(Math.PI) : g, m, { node: `${id}:spin:wheel`, share: turn !== s }); // turn: the side on which a badge has to be turned to stand upright
  const t = def('tyre', 'Tyre', o.text.tyre, ex(0, 1000, 0), { facts: W.tyreFacts }); t.node(`${id}:hub:tyre`, H).node(`${id}:spin:tyre`, M4.id(), `${id}:hub:tyre`);
  t.add(W.tyre.geo, 'tyre', { node: `${id}:spin:tyre`, share: true }); if (W.ring) t.add(W.ring.geo, W.ringMat, { node: `${id}:spin:tyre`, uv: W.ring.uv, ao: false, share: true });
  // disc
  const D = o.disc, d = def('disc', 'Brake disc', o.text.disc, ex(0, 470, 0), { facts: D.facts }); d.node(`${id}:hub:disc`, H).node(`${id}:spin:disc`, M4.id(), `${id}:hub:disc`);
  const dn = { node: `${id}:spin:disc`, share: true }; d.add(D.g.ring, D.mat, dn).add(D.g.vanes, D.mat, dn).add(D.g.hat, D.hatMat || 'blackSteel', dn).add(D.g.bobbins, 'zinc', dn);
  // caliper, turned to its clock position (deg from rearward, + = downwards in the wheel frame of the right side)
  const C = o.caliper, k = def('caliper', 'Brake caliper', o.text.caliper, ex(c.front ? 260 : -260, 470, 60), { facts: C.facts }); k.node(`${id}:hub:caliper`, H);
  const turn = M4.rx(((C.at * Math.PI) / 180) * (s > 0 ? 1 : -1)), cg = (g) => g.apply(turn);
  k.add(cg(C.g.body), C.mat, { node: `${id}:hub:caliper` }).add(cg(C.g.pads), 'friction', { node: `${id}:hub:caliper` }).add(cg(C.g.pins), 'steel', { node: `${id}:hub:caliper` }).add(cg(C.g.clip), 'steel', { node: `${id}:hub:caliper` });
  if (C.decal) k.add(cg(C.decal.geo), C.decal.mat, { node: `${id}:hub:caliper`, uv: C.decal.uv, ao: false });
  // knuckle and hub
  const kn = def('knuckle', c.front ? 'Knuckle' : 'Hub carrier', o.text.knuckle, ex(0, 250, 0)); kn.node(`${id}:hub:knuckle`, H).node(`${id}:spin:knuckle`, M4.id(), `${id}:hub:knuckle`);
  const loc = (p) => { const v = new H.constructor().copy(H).invert(), e = v.elements, q = mir(p, s); return [e[0] * q[0] + e[4] * q[1] + e[8] * q[2] + e[12], e[1] * q[0] + e[5] * q[1] + e[9] * q[2] + e[13], e[2] * q[0] + e[6] * q[1] + e[10] * q[2] + e[14]]; };
  const js = Object.values(axle.links).map((l) => loc(l.b)).concat(axle.aarm ? [loc(axle.aarm.b)] : []), inn = -(o.hubDepth || 62);
  const cb = [-0.42, 0.42].map((a) => { const q = ((C.at * Math.PI) / 180) * (s > 0 ? 1 : -1) + a; return [inn + 12, (o.bossR || 150) * Math.cos(q), (o.bossR || 150) * Math.sin(q)]; });
  const kf = S.sub(S.smin(16, S.cyl([inn - 18, 0, 0], [inn + 34, 0, 0], 52, 6), ...js.map((p) => S.capsule([inn + 6, p[1] * 0.22, p[2] * 0.22], [lerp(inn, p[0], 0.85), p[1] * 0.93, p[2] * 0.93], 21, 13)), ...cb.map((p) => S.capsule([inn + 8, p[1] * 0.3, p[2] * 0.3], p, 18, 14))), S.cyl([-200, 0, 0], [60, 0, 0], 35), ...cb.map((p) => S.cyl([p[0] - 40, p[1], p[2]], [p[0] + 40, p[1], p[2]], 6)));
  const bb = 330; kn.add(S.mesh(kf, { min: [-170, -bb, -bb], max: [40, bb, bb], h: 3.4, err: 0.25, name: 'knuckle' }), 'forged', { node: `${id}:hub:knuckle` });
  kn.add(js.map((p) => sphere(14, p, 24)), 'ground', { node: `${id}:hub:knuckle` }).add(js.map((p) => rod([p[0], p[1], p[2] - 15], [p[0], p[1], p[2] + 15], 8, { seg: 16 })), 'zinc', { node: `${id}:hub:knuckle` });
  kn.add(merge(cylX(34, inn - 14, inn + 40, { c: 2 }), cylX(o.hatR || 74, D.mountIn - 9, D.mountIn, { c: 1.5, seg: 64 }), cylX(36, inn + 30, D.mountIn + 14, { c: 2 })), 'steel', { node: `${id}:spin:knuckle` });
  // links
  const sus = def('suspension', o.text.susName, o.text.suspension, ex(0, 90, 0));
  for (const [n, l] of Object.entries(axle.links)) {
    const a = mir(l.a, s), b = mir(l.b, s), L = v3.dist(a, b), g = link(L, l.style || o.linkStyle?.[n] || (n === 'tie' ? { w: 17, t: 17, end: 15 } : n === 'toe' ? { w: 24, t: 22, end: 16 } : { w: 38, t: 24, end: 20 }));
    sus.node(`${id}:link:${n}`, between(a, b)); let arm = g.arm;
    if (l.pad) arm = merge(arm, S.mesh(S.sub(S.smin(10, S.cyl([L * l.pad, 0, 4], [L * l.pad, 0, 16], 62, 5), S.box([L * l.pad, 0, 2], [170, 46, 22], 8)), S.cyl([L * l.pad, 0, 9], [L * l.pad, 0, 40], 52)), { h: 3, err: 0.2 }));
    sus.add(arm, n === 'tie' ? 'blackSteel' : 'forged', { node: `${id}:link:${n}` }).add(g.ends, n === 'tie' ? 'zinc' : 'machined', { node: `${id}:link:${n}` });
  }
  for (const [key, A] of [['upper', axle.aarm], ['lower', axle.larm]]) {
    if (!A) continue; const p1 = mir(A.p1, s), p2 = mir(A.p2, s), b = mir(A.b, s), mid = v3.lerp(p1, p2, 0.5), F = M4.axisX(mid, v3.sub(p2, p1), v3.sub(b, mid)), inv = F.clone().invert(), q = (p) => { const e = inv.elements; return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]]; };
    const a1 = q(p1), a2 = q(p2), bl = q(b), leg = (a) => S.pipe(spline([a, v3.add(v3.lerp(a, bl, 0.5), [a[0] * 0.12, 0, 0]), bl], 9), (t) => lerp(15, 13, t), 0);
    const arm = S.smin(12, leg(a1), leg(a2), S.capsule(v3.lerp(a1, bl, 0.42), v3.lerp(a2, bl, 0.42), 8), S.sphere(bl, 21), S.cyl([a1[0] - 17, 0, 0], [a1[0] + 17, 0, 0], 20, 3), S.cyl([a2[0] - 17, 0, 0], [a2[0] + 17, 0, 0], 20, 3));
    sus.node(`${id}:aarm:${key}`, F); const r = 40; const xs = [a1[0], a2[0], bl[0]], ys = [0, bl[1]], zs = [0, bl[2]];
    sus.add(S.mesh(S.sub(arm, S.cyl([a1[0] - 40, 0, 0], [a1[0] + 40, 0, 0], 12), S.cyl([a2[0] - 40, 0, 0], [a2[0] + 40, 0, 0], 12)), { min: [Math.min(...xs) - r, Math.min(...ys) - r, Math.min(...zs) - r], max: [Math.max(...xs) + r, Math.max(...ys) + r, Math.max(...zs) + r], h: 3, err: 0.2 }), 'forged', { node: `${id}:aarm:${key}` });
    sus.add([a1, a2].map((a) => cylX(12, a[0] - 22, a[0] + 22, { bore: 5, c: 1 })), 'machined', { node: `${id}:aarm:${key}` });
  }
  // spring / damper
  const unit = (key, low, top, u) => {
    const a = mir(low, s), b = mir(top, s), L = v3.dist(a, b), cv = coilover({ L, ...u }), p = def(u.partId || 'damper', u.name || 'Damper', o.text.damper, ex(0, 60, 260)), n = (k2) => `${id}:coil:${key}.${k2}`;
    p.node(n('low'), between(a, b)).node(n('top'), between(b, a)); p.add(cv.body, u.bodyMat || 'aluminium', { node: n('low') });
    p.add(cv.rod.apply(M4.mul(M4.t(L, 0, 0), M4.ry(Math.PI))), 'blackSteel', { node: n('top') }).add(cv.top.apply(M4.mul(M4.t(L, 0, 0), M4.ry(Math.PI))), 'machined', { node: n('top') }).add(cv.boot.apply(M4.mul(M4.t(L, 0, 0), M4.ry(Math.PI))), 'rubber', { node: n('top') });
    if (!u.noSpring) { p.node(n('spring'), between(a, b)); p.add(cv.spring, u.springMat || 'spring', { node: n('spring') }); }
    if (cv.reservoir) p.add(cv.reservoir.apply(between(v3.add(b, [u.res?.[0] ?? -60, (u.res?.[1] ?? -40) * s, u.res?.[2] ?? -130]), v3.add(b, [(u.res?.[0] ?? -60) - 8, (u.res?.[1] ?? -40) * s, 0]))), 'aluminium');
  };
  if (axle.coil) unit('coil', axle.coil.low, axle.coil.top, o.coil || {});
  if (axle.damper) unit('damper', axle.damper.low, axle.damper.top, { noSpring: true, ...(o.damper || {}) });
  if (axle.spring) {
    const l = axle.links[axle.spring.on], low = v3.add(v3.lerp(l.a, l.b, axle.spring.s), [0, 0, 12]), a = mir(low, s), b = mir(axle.spring.top, s), L = v3.dist(a, b), p = def('damper', 'Spring and damper', o.text.damper, ex(0, 60, 260));
    p.node(`${id}:coil:spring.spring`, between(a, b)); const cv = coilover({ L: L / 0.98, sR: 47, wire: 13, coils: 6.4, s0: 0.01, s1: 0.99, ...(o.spring || {}) }); p.add(cv.spring, 'spring', { node: `${id}:coil:spring.spring` }); p.add(cylX(56, 0, 12, { c: 2, bore: 18 }).apply(between(v3.add(b, [0, 0, 0]), v3.add(b, [0, 0, 20]))), 'machined');
  }
  // anti-roll bar (one part per axle)
  if (axle.arb) {
    const p = sc.part(`arb-${c.front ? 'front' : 'rear'}`, { name: `Anti-roll bar, ${c.front ? 'front' : 'rear'}`, cat: 'chassis', desc: o.text.arb, explode: [c.front ? -260 : 260, 0, 60, 0.05], priority: 3 });
    p.add(sweep(spline(axle.arb.bar.map((q) => mir(q, s)), 40), o.arbR || 13, { seg: 18 }), o.arbMat || 'blackSteel').add(rod(mir(axle.arb.drop[0], s), mir(axle.arb.drop[1], s), 6), 'zinc').add(axle.arb.drop.map((q) => sphere(12, mir(q, s), 20)), 'machined');
    const m = mir(axle.arb.bar[axle.arb.bar.length - 2], s); p.add(box(m[0], m[1], m[2], 46, 30, 46, 6), 'rubber');
  }
  // drive shaft
  if (o.shaft) { const a = mir(o.shaft.a, s), b = mir(o.shaft.b, s), L = v3.dist(a, b), g = driveShaft(L, o.shaft), p = def('driveshaft', 'Drive shaft', o.text.shaft, ex(0, 200, 0), { cat: 'driveline' }); p.node(`${id}:shaft:axle`, between(a, b)).node(`${id}:shaftspin:axle`, M4.id(), `${id}:shaft:axle`); p.add(g.shaft, 'steel', { node: `${id}:shaftspin:axle` }).add(g.boots, 'rubber', { node: `${id}:shaftspin:axle` }); }
  void polarX; void TAU; void Geo;
}
