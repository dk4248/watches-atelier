import * as THREE from 'three';

// Turns every shaft, gear, sleeve and wheel from the simulation's angles (degrees, all slowed alike), and
// moves the suspension: steer, bump and the links between body and hub.

const D2R = Math.PI / 180;
const T0 = new THREE.Matrix4(), R0 = new THREE.Matrix4(), v = new THREE.Vector3();
export function spinner(car) {
  const groups = new Map(), all = [...car.nodes.entries()];
  const pick = (p) => { let g = groups.get(p); if (!g) { g = all.filter(([k]) => k === p || k.startsWith(p + ':')).map(([, o]) => o); groups.set(p, g); } return g; };
  // rotate (and slide by dx along the node's own axis) every node whose name starts with `p`
  return (p, deg, dx = 0) => { for (const o of pick(p)) { R0.makeRotationX(deg * D2R); if (dx) { T0.makeTranslation(dx, 0, 0); o.matrix.multiplyMatrices(o.userData.rest, T0).multiply(R0); } else o.matrix.multiplyMatrices(o.userData.rest, R0); o.matrixWorldNeedsUpdate = true; } };
}

export function createDriveKin(car, spec) {
  const D = spec.driveline, spin = spinner(car), slide = {}, smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  const K = {
    // --- automated manual: clutch, optional counter gear, two parallel shafts
    'two-shaft'(s) {
      const inp = s.input, c = -D.counter.za / D.counter.zb, prop = inp * c, out = s.output;
      spin('clutch:cover', s.crank); spin('clutch:disc', inp); spin('ctr:in', inp); spin('ctr:out', prop); spin('gb:out', out);
      const rel = -(1 - s.clutch) * 7; spin('clutch:release', 0, rel);
      for (const g of D.gears) { const r = g.za / g.zb; if (g.idler) { spin('gb:idler', (-prop * g.za) / g.idler); spin(`gb:g${g.n}`, prop * r); } else if (g.loose === 'out') spin(`gb:g${g.n}`, -prop * r); else spin(`gb:g${g.n}`, -out / r); }
      const eng = (g, k) => { const q = D.gears.find((a) => a.n === (g < 0 ? 'R' : String(g))); return q && String(q.hub) === k ? q.side : 0; };
      for (const [k, h] of Object.entries(D.hubs)) { const a = eng(s.shift ? s.shiftFrom : s.gear, k), b = eng(s.shift ? s.shiftTo : s.gear, k), t = s.shift || 0, x = 9 * (a * (1 - smooth((t - 0.2) / 0.25)) * (t ? 1 : 1) + (t ? b * smooth((t - 0.5) / 0.25) : 0)); slide[k] = t ? x : 9 * b; spin(`gb:s${k}`, h.on === 'in' ? prop : out, slide[k]); spin(`gb:f${k}`, 0, slide[k]); }
      final(s, out);
    },
  };
  function final(s, out) { const o = (-out * D.finalZ[0]) / D.finalZ[1], d = s.diff || 0; spin('diff:cage', o); spin('diff:l', o - d); spin('diff:r', o + d); }
  if (D.kinds) Object.assign(K, D.kinds(spin, D, smooth));
  return { spin, update: (s) => K[D.type]?.(s) };
}

export function createChassisKin(car, spec) {
  const C = spec.chassis, spin = spinner(car), M = new THREE.Matrix4(), A = new THREE.Vector3(), B = new THREE.Vector3(), q = new THREE.Quaternion(), pos = new THREE.Vector3();
  const names = [...car.nodes.keys()], corners = {};
  const mir = (p, s) => new THREE.Vector3(p[0], p[1] * s, p[2]);
  for (const [id, c] of Object.entries(C.corners)) {
    const ax = c.front ? C.front : C.rear, s = c.side, get = (n) => car.nodes.get(n), hub = names.filter((n) => n.startsWith(`${id}:hub:`)).map(get), links = [], arms = [], coils = [];
    for (const [n, l] of Object.entries(ax.links)) { const o = get(`${id}:link:${n}`); if (o) links.push({ o, a: mir(l.a, s), b: mir(l.b, s), rack: !!l.rack, n }); }
    for (const [n, a] of [['upper', ax.aarm], ['lower', ax.larm]]) { const o = a && get(`${id}:aarm:${n}`); if (o) arms.push({ o, p1: mir(a.p1, s), p2: mir(a.p2, s), b: mir(a.b, s) }); }
    for (const k of ['coil', 'spring', 'damper']) { const d = ax[k]; if (!d) continue; const l = d.on && ax.links[d.on], low = d.low ? mir(d.low, s) : mir(l.a, s).lerp(mir(l.b, s), d.s).add(new THREE.Vector3(0, 0, 12)); coils.push({ low, top: mir(d.top, s), on: d.on, s: d.s ?? 1, L0: low.distanceTo(mir(d.top, s)), n: { low: get(`${id}:coil:${k}.low`), top: get(`${id}:coil:${k}.top`), spring: get(`${id}:coil:${k}.spring`) } }); }
    const shaft = names.filter((n) => n === `${id}:shaft:axle`).map(get)[0];
    corners[id] = { c, s, hub, links, arms, coils, shaft, king: [mir(ax.kingpin.bottom, s), mir(ax.kingpin.top, s)], T: new THREE.Matrix4(), shaftEnds: shaft ? null : null };
    if (shaft) { const e = shaft.userData.rest.elements; corners[id].sa = new THREE.Vector3(e[12], e[13], e[14]); corners[id].sdir = new THREE.Vector3(e[0], e[1], e[2]); }
  }
  // node frame: local X from a to b, stretched along X by k
  const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), up = new THREE.Vector3(0, 0, 1);
  function aim(o, a, b, k = 1) { X.subVectors(b, a); const l = X.length(); X.divideScalar(l); Z.copy(up).addScaledVector(X, -up.dot(X)); if (Z.lengthSq() < 1e-6) Z.set(1, 0, 0).addScaledVector(X, -X.x); Z.normalize(); Y.crossVectors(Z, X); o.matrix.makeBasis(X.multiplyScalar(k), Y, Z).setPosition(a); o.matrixWorldNeedsUpdate = true; return l; }
  const rackDY = { v: 0 };
  // steer = road-wheel angle (deg, + = left), heave[id] = wheel travel relative to the body (mm, + = up)
  function update(s, steer = 0, heave = {}) {
    const L = C.wheelbase, tr = C.trackF, t = Math.tan(steer * D2R); rackDY.v = -steer * D2R * 142;
    const rk = car.nodes.get('rack'); if (rk) { rk.matrix.copy(rk.userData.rest); rk.matrix.elements[13] += rackDY.v; rk.matrixWorldNeedsUpdate = true; }
    for (const [id, k] of Object.entries(corners)) {
      const h = heave[id] || 0; let d = 0; if (k.c.front && t) d = Math.atan(L / (L / t + (k.s > 0 ? tr / 2 : -tr / 2)) ) ; // Ackermann, left turn positive
      const ax = A.subVectors(k.king[1], k.king[0]).normalize(), p = k.king[0]; q.setFromAxisAngle(ax, d); M.makeRotationFromQuaternion(q); k.T.makeTranslation(p.x, p.y, p.z + h).multiply(M).multiply(R0.makeTranslation(-p.x, -p.y, -p.z));
      for (const o of k.hub) { o.matrix.multiplyMatrices(k.T, o.userData.rest); o.matrixWorldNeedsUpdate = true; }
      for (const l of k.links) { pos.copy(l.a); if (l.rack) pos.y += rackDY.v; B.copy(l.b).applyMatrix4(k.T); l.now = l.now || new THREE.Vector3(); l.now.copy(B); aim(l.o, pos, B, 1); }
      for (const a of k.arms) { B.copy(a.b).applyMatrix4(k.T); const mid = v.addVectors(a.p1, a.p2).multiplyScalar(0.5); const x = X.subVectors(a.p2, a.p1).normalize().clone(), z = B.clone().sub(mid); z.addScaledVector(x, -z.dot(x)).normalize(); const y = new THREE.Vector3().crossVectors(z, x); a.o.matrix.makeBasis(x, y, z).setPosition(mid); a.o.matrixWorldNeedsUpdate = true; }
      for (const g of k.coils) { const l = k.links.find((q2) => q2.n === g.on); if (l) { pos.copy(g.low); const f = g.s; pos.x += (l.now.x - l.b.x) * f; pos.y += (l.now.y - l.b.y) * f; pos.z += (l.now.z - l.b.z) * f; } else pos.copy(g.low).applyMatrix4(k.T); if (g.n.low) aim(g.n.low, pos, g.top); if (g.n.top) aim(g.n.top, g.top, pos); if (g.n.spring) aim(g.n.spring, pos, g.top, pos.distanceTo(g.top) / g.L0); }
      if (k.shaft) { B.set(k.c.at[0], k.c.at[1] - k.s * 69, k.c.at[2]).applyMatrix4(k.T); aim(k.shaft, k.sa, B); }
      // rolling: local X points outwards, so left and right turn opposite ways; forward = − about +y
      const w = -(s.wheel || 0) * (k.c.front ? C.frontSpeed || 1 : 1) * k.s; // frontSpeed: front tyres smaller than the rear ones turn faster spin(`${id}:spin`, w); spin(`${id}:shaftspin`, w);
    }
  }
  return { update, corners };
}
