// Lexus LFA engine (1LR-GUE). Layout from Toyota's own exploded drawings: gear-and-chain cam drive at the
// front, pumps driven from the rear of the crank, ten throttles in the vee, headers outboard.
import * as THREE from 'three';
import { DEG, Geo, M4, TAU, bolt, box, cylX, extrude, filletPath, gear, lerp, merge, polarX, poly, revolve, rod, shaft, smooth, sphere, spline, sweep, v3, bellows, torusX } from '../lib/geo.mjs';
import * as S from '../lib/sdf.mjs';
import { Engine, chainLoop, meshPhase, splitOn, sprocketR } from '../lib/engine.mjs';
import { loop } from '../../src/garage/engine-math.js';
import { engine as e } from './spec.mjs';

const YZ = new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1); // XY drawing → (y, z), depth along x

export function buildEngine(sc) {
  const E = new Engine(sc, e), { m, zc } = E, B = E.b, cb = Math.cos(B), sb = Math.sin(B), cyl = Object.values(m.cyl), sides = [1, -1];
  // cutaway: everything outboard of the left bank's own centre plane goes, so all five of its cylinders open up
  const leftW = (x, y, z) => -y * cb - (z - zc) * sb; // w of the left bank
  const cut = (x, y, z) => -leftW(x, y, z), cutFront = (x, y) => y + 6;

  // ================================================================ moving parts
  E.crankTrain({
    crankText: 'Five throws set 72 degrees apart, so the V10 fires every 72 degrees of rotation. It revs to 9,000 rpm.', crankFacts: { Throws: '5 at 72°', Stroke: '79 mm', 'Main bearings': '6' },
    rodText: 'Titanium rods, 40 percent lighter than steel ones. Two share each crank pin, side by side.', rodFacts: { Count: '10', Material: 'titanium', Length: '150 mm (estimated)' }, rodMat: 'titanium',
    pistonText: 'Forged pistons made by Yamaha. At 9,000 rpm each one stops and reverses 300 times a second.', pistonFacts: { Count: '10', Bore: '88 mm', Compression: '12.0 : 1', 'Mean speed': '23.7 m/s at 9,000 rpm' },
  });
  E.valvetrain({
    valve_in: 'Solid titanium intake valves, two per cylinder. Low weight lets them follow the cams at 9,000 rpm.', valve_ex: 'Solid titanium exhaust valves. They open before the piston reaches the bottom so the gas rushes out.', valveFacts: { Material: 'titanium' },
    springText: 'Wound from oval wire, which leaves more room to compress and keeps the moving mass low.', followerName: 'Finger followers', followerText: 'Racing-style sliding fingers between cam and valve. A diamond-like carbon coating keeps friction low.', followerFacts: { Coating: 'DLC-Si' },
    pivotText: 'Solid posts the fingers rock on; clearance is set with shims.', camText: 'Hollow camshaft with ten lobes. It turns at half crank speed and opens its valves in firing order.',
  });

  // ================================================================ cam drive (front)
  const T = e.timing, Rs = sprocketR(T.idlerSprocket, T.pitch), Rk = sprocketR(T.camSprocket, T.pitch), [iy, iz] = T.idler.at, camYZ = (k) => { const q = m.toYZ(1, ...m.camCentre(k)); return q; };
  const cIn = camYZ('in'), cEx = camYZ('ex');
  const strand = (a, b, off, r, defl) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), rt = [d[1] / l, -d[0] / l], mid = [(a[0] + b[0]) / 2 + rt[0] * off, (a[1] + b[1]) / 2 + rt[1] * off]; return { c: [mid[0] + rt[0] * (r - defl), mid[1] + rt[1] * (r - defl)], r, out: true, dir: [-rt[0], -rt[1]] }; };
  const g1 = strand([iy, iz], cEx, (Rs + Rk) / 2, 620, 1.5), g2 = strand(cIn, [iy, iz], (Rs + Rk) / 2, 250, 9); delete g1.dir;
  const wheels = [{ c: [iy, iz], z: T.idlerSprocket }, g1, { c: cEx, z: T.camSprocket }, { c: cIn, z: T.camSprocket }, g2];
  const chainP = E.part('timing-chains', 'Timing chains', 'timing', 'One roller chain per bank drives both of its camshafts from an idler gear.', { priority: 1, facts: { Chains: '2', Pitch: '8 mm (estimated)' }, engExplode: [-420, 0, 60, 0.05], ao: 'moving' });
  const crankG = gear({ z: T.gear.z, m: T.gear.m, w: 11, bore: e.crank.snout, helix: 0 });
  const cg = E.crankPart; cg.add(crankG.at(T.gear.x[0], 0, 0), 'steel', { node: 'crank' });
  const idP = E.part('idler-gears', 'Idler gears', 'timing', 'Two gears take drive from the crank. A spring-loaded scissor gear behind each one takes up the backlash so the train runs quietly.', { priority: 1, facts: { Teeth: '39 (estimated)', Ratio: '1 : 1.5' }, engExplode: [-300, 0, 60, 0.05], ao: 'moving' });
  const phP = E.part('vvt-phasers', 'VVT-i phasers', 'timing', 'Oil pressure turns each camshaft against its sprocket to advance or retard the valves while the engine runs.', { priority: 1, facts: { Count: '4', Range: '45° intake, 30° exhaust (estimated)' }, engExplode: [-520, 0, 60, 0.1], ao: 'moving' });
  let Lr;
  for (const s of sides) {
    const n = s > 0 ? 'R' : 'L', L = E.chain(n, { x: T.chainX, wheels, pitch: T.pitch, side: s, part: chainP, wheelDir: -1, tpr: (T.gear.z / T.idler.z) * T.idlerSprocket }); sc.extra.shafts[`idler:${n}`] = -T.gear.z / T.idler.z; if (s > 0) Lr = L;
    // idler: double gear plus sprocket
    const ang = Math.atan2(iz, s * iy), ph = meshPhase(0, T.gear.z, T.idler.z, ang), sp = E.phase(L, 0, s);
    idP.node(`idler:${n}`, M4.t(0, s * iy, zc + iz));
    idP.add(gear({ z: T.idler.z, m: T.gear.m, w: 8, bore: 17 }).rx(ph).at(T.gear.x[0], 0, 0), 'steel', { node: `idler:${n}` }).add(gear({ z: T.idler.z, m: T.gear.m, w: 2.6, bore: 26 }).rx(ph).at(T.gear.x[0] + 8.4, 0, 0), 'darkSteel', { node: `idler:${n}` });
    idP.add(E.sprocket(T.idlerSprocket, T.pitch, 6, { bore: 15 }).rx(sp).at(T.chainX, 0, 0), 'steel', { node: `idler:${n}` }).add(cylX(21, T.chainX - 6, -49, { bore: 15, c: 0.6 }), 'steel', { node: `idler:${n}` }).add(torusX(38, 2, T.gear.x[0] - 0.4, 56, 10), 'spring', { node: `idler:${n}` });
    idP.add([cylX(14.5, -77, -44, { c: 1 }), bolt(8, 0).at(-77, 0, 0)].map((g) => g.at(0, s * iy, zc + iz)), 'steel');
    // cam sprockets with their phasers
    for (const [k, i] of [['ex', 2], ['in', 3]]) {
      const c = camYZ(k), key = `spr:${n}:${k}`, P = E.phaser(34, 19), at = M4.t(0, s * c[0], zc + c[1]); phP.node(key, at);
      phP.add(E.sprocket(T.camSprocket, T.pitch, 6, { bore: 14 }).rx(E.phase(L, i, s)).at(T.chainX, 0, 0), 'steel', { node: key }).add(P.body.apply(M4.mul(M4.t(-73, 0, 0), M4.ry(Math.PI))), 'aluminium', { node: key }).add(P.bolts.apply(M4.mul(M4.t(-73, 0, 0), M4.ry(Math.PI))), 'blackSteel', { node: key }).add(P.centre.apply(M4.mul(M4.t(-73, 0, 0), M4.ry(Math.PI))), 'zinc', { node: key });
    }
  }
  { // chain guides, tensioners, idler bracket
    const G = E.part('chain-guides', 'Chain guides and tensioners', 'timing', 'A fixed slipper steadies the pulling side; on the slack side an oil-fed plunger keeps the chain tight.', { priority: 2, engExplode: [-360, 0, 60, 0.05] });
    const arc = (i, d0, d1, ext) => { const sg = Lr.seg.filter((q) => q.arc && q.i === i)[0], w = Lr.wheels[i], r0 = w.r - 4.4, a0 = sg.a, a1 = sg.a + sg.d, ex = ext / w.r * Math.sign(sg.d), pts = [], N = 26; for (let k = 0; k <= N; k++) { const a = lerp(a0 - ex, a1 + ex, k / N); pts.push([a]); } const at = (a, r) => [w.c[0] - r * Math.sin(a), w.c[1] + r * Math.cos(a)]; const o = pts.map(([a]) => at(a, r0 - d0)), q = pts.map(([a], k) => at(a, r0 - d0 - d1(k / N))); return o.concat(q.reverse()); };
    for (const s of sides) { const put = (o, w, x) => { let g = extrude(poly.ccw(o), w).apply(YZ).at(x - w / 2, 0, zc); return s > 0 ? g : g.mirrorY(); };
      G.add(put(arc(1, 0, () => 3.4, 78), 15, T.chainX), 'plastic').add(put(arc(1, 3.4, (t) => 5 + 4 * Math.sin(Math.PI * t), 76), 11, T.chainX), 'aluminium').add(put(arc(4, 0, () => 3.4, 84), 15, T.chainX), 'plastic').add(put(arc(4, 3.4, (t) => 5 + 11 * Math.sin(Math.PI * Math.min(1, t * 1.15)), 82), 12, T.chainX), 'aluminium');
      const t0 = Lr.wheels[4], sg = Lr.seg.find((q) => q.arc && q.i === 4), am = sg.a + sg.d * 0.42, pt = (r) => [T.chainX, s * (t0.c[0] - r * Math.sin(am)), zc + t0.c[1] + r * Math.cos(am)];
      G.add(rod(pt(t0.r - 22), pt(t0.r - 46), 7), 'ground').add(rod(pt(t0.r - 34), pt(t0.r - 74), 12.5, { c: 2 }), 'castAlFine').add(box(...pt(t0.r - 56), 24, 40, 20, 4), 'castAlFine'); }
    const br = S.smin(8, S.extPoly(poly.hullOfCircles([[-iy, iz, 17], [iy, iz, 17], [0, iz + 58, 14]], 16).map(([a, b]) => [a, b + zc]), 'x', -84, -77, 1.5)), bh = [[-iy, iz], [iy, iz], [0, iz + 58]].map(([a, b]) => S.cyl([-90, a, zc + b], [-70, a, zc + b], 8.2)), win = S.extPoly(poly.round([[-30, iz + 6], [30, iz + 6], [0, iz + 40]], 8).map(([a, b]) => [a, b + zc]), 'x', -90, -70);
    G.add(S.mesh(S.sub(br, win, ...bh), { min: [-86, -80, zc + 40], max: [-75, 80, zc + 145], h: 1.8 }), 'castAlFine');
  }
  { // small front oil pump driven by the left idler
    const zp = 20, r = (T.idler.z + zp) * T.gear.m / 2, a = 74 * DEG, c = [-iy + r * Math.cos(a), iz + r * Math.sin(a)], ph = meshPhase(meshPhase(0, T.gear.z, T.idler.z, Math.atan2(iz, -iy)), T.idler.z, zp, a);
    const P = E.part('front-oil-pump', 'Front scavenge pump', 'oil', 'Gear-driven pump that empties oil from the timing case and the cylinder heads.', { priority: 3, engExplode: [-260, 0, 160, 0.05], ao: 'moving' }); P.node('frontpump', M4.t(0, c[0], zc + c[1]));
    P.add(gear({ z: zp, m: T.gear.m, w: 9, bore: 7 }).rx(ph).at(T.gear.x[0], 0, 0), 'steel', { node: 'frontpump' }).add(cylX(7, -64, -30), 'steel', { node: 'frontpump' });
    P.add(S.mesh(S.smin(6, S.cyl([-47, c[0], zc + c[1]], [-6, c[0], zc + c[1]], 24, 4), S.cyl([-47, c[0] + 22, zc + c[1] + 12], [-10, c[0] + 22, zc + c[1] + 12], 17, 3), S.box([-20, c[0] + 8, zc + c[1] - 16], [28, 60, 18], 4)), { h: 2.2 }), 'castAlFine');
    sc.extra.shafts.frontpump = T.gear.z / zp;
  }

  // ================================================================ crank ends: rotor, damper, pulley, flywheel
  {
    const rot = [[60, 0]]; void rot; const n = 36, pts = []; for (let k = 0; k < n * 2; k++) { const a = (k / (n * 2)) * TAU, r = k % 2 && k < 2 * n - 3 ? 58 : 63; pts.push([r * Math.cos(a), r * Math.sin(a)], [r * Math.cos(a + TAU / (n * 2) * 0.86), r * Math.sin(a + TAU / (n * 2) * 0.86)]); }
    const D = E.part('damper', 'Viscous damper and pulley', 'bottom', 'A heavy ring floating in thick silicone oil soaks up the twisting vibration of the long crankshaft. The ribbed pulley drives the belt.', { facts: { Type: 'viscous' }, engExplode: [-640, 0, 0, 0.1], ao: 'moving' }); D.node('crank:damper', M4.t(0, 0, zc));
    D.add(extrude(pts, 3, { holes: [poly.circle(24, 40), ...Array.from({ length: 6 }, (_, k) => poly.circle(7, 20, 42 * Math.cos((k * TAU) / 6), 42 * Math.sin((k * TAU) / 6)))] }).apply(YZ).at(-103, 0, 0), 'darkSteel', { node: 'crank:damper' });
    D.add(revolve([[-128, 28], [-128, 92], [-125, 97], [-110, 97], [-107, 93], [-107, 28]], 96), 'blackSteel', { node: 'crank:damper' }).add(revolve([[-129.4, 40], [-129.4, 88], [-128, 88], [-128, 40]], 96), 'machined', { node: 'crank:damper' });
    const rib = [[-148, 30], [-148, 64]]; for (let k = 0; k < 6; k++) rib.push([-147 + k * 3.1, 66], [-145.4 + k * 3.1, 62.4]); rib.push([-128.4, 66], [-128.4, 54], [-143, 54], [-143, 30]); D.add(revolve(rib, 96), 'blackSteel', { node: 'crank:damper' }).add(merge(polarX(bolt(6, 0).at(-143, 44, 0), 4), bolt(18, 0).at(-146, 0, 0), cylX(26, -146, -128, { c: 1.5 })), 'zinc', { node: 'crank:damper' });
    const F = E.part('flywheel', 'Flywheel', 'bottom', 'Light steel flywheel. Low inertia lets the V10 go from idle to 9,000 rpm in 0.6 seconds, too fast for a needle, so the car has a digital rev counter.', { facts: { Mass: '4.8 kg', 'Idle to red line': '0.6 s' }, engExplode: [420, 0, 0, 0.1], ao: 'moving' }); F.node('crank:flywheel', M4.t(0, 0, zc));
    F.add(revolve([[520, 20], [520, 54], [525, 70], [525, 112], [522, 116], [522, 134], [533, 134], [534, 128], [534, 78], [530, 56], [530, 20]], 96), 'steel', { node: 'crank:flywheel' }).add(gear({ z: 122, m: 2.25, w: 9, bore: 132.6 }).at(522, 0, 0), 'darkSteel', { node: 'crank:flywheel' }).add(merge(polarX(bolt(9, 0).apply(M4.rz(Math.PI)).at(530, 34, 0), 8), polarX(bolt(7, 0).apply(M4.rz(Math.PI)).at(534, 122, 0), 12)), 'zinc', { node: 'crank:flywheel' });
  }
  { // rear pump drive
    const R = e.rear, P = E.part('pump-drive', 'Pump drive', 'oil', 'At the back of the engine the crank turns two large gears; each drives a short chain to one pump unit.', { priority: 2, engExplode: [260, 0, -60, 0.05], ao: 'moving' }), gc = gear({ z: R.gear, m: R.m, w: 10, bore: 29 }).at(R.x[0], 0, 0); E.crankPart.add(gc, 'steel', { node: 'crank' });
    for (const s of sides) { const n = s > 0 ? 'pumpR' : 'pumpL', c = R.at, w = [{ c, z: R.sprocket }, { c: R.pump, z: R.pumpZ }], cc = [{ c: R.pump, z: R.pumpZ }, { c, z: R.sprocket }]; void w; const L = E.chain(n, { x: R.chainX, wheels: cc, pitch: 8, side: s, part: P, wheelDir: -1, tpr: (R.gear / R.big) * R.sprocket, width: 8 }), a = Math.atan2(c[1], s * c[0]);
      P.node(`rear:${n}`, M4.t(0, s * c[0], zc + c[1])).node(`pump:${n}`, M4.t(0, s * L.wheels[0].c[0], zc + L.wheels[0].c[1]));
      const big = gear({ z: R.big, m: R.m, w: 9, bore: 60 }).rx(meshPhase(0, R.gear, R.big, a)), web = extrude(poly.circle(60.5, 72), 4, { holes: [poly.circle(9, 28), ...Array.from({ length: 7 }, (_, k) => poly.circle(13, 28, 38 * Math.cos((k * TAU) / 7), 38 * Math.sin((k * TAU) / 7)))] }).apply(YZ).at(2.5, 0, 0);
      P.add(merge(big, web.shade(30)).at(R.x[0], 0, 0), 'steel', { node: `rear:${n}` }).add([E.sprocket(R.sprocket, 8, 5, { bore: 9 }).rx(E.phase(L, 1, s)).at(R.chainX, 0, 0), cylX(12, R.x[0], R.chainX + 5, { bore: 9 })], 'steel', { node: `rear:${n}` }).add([E.sprocket(R.pumpZ, 8, 5, { bore: 9 }).rx(E.phase(L, 0, s)).at(R.chainX, 0, 0), cylX(9, 300, R.chainX + 7)], 'steel', { node: `pump:${n}` }).add(cylX(8.8, 470, R.chainX + 9).at(0, s * c[0], zc + c[1]), 'ground');
      sc.extra.shafts[`rear:${n}`] = -R.gear / R.big; sc.extra.shafts[`pump:${n}`] = -(R.gear / R.big) * (R.sprocket / R.pumpZ);
    }
  }

  // ================================================================ castings
  const BX = [-48, 478], bores = S.union(...cyl.map((c) => S.cyl(E.p(c.side, c.x, 0, 52), E.p(c.side, c.x, 0, 250), e.bore / 2))), mains = E.mains;
  { // cylinder block (upper crankcase)
    const bankBox = (s) => E.inB((x, w, u) => { const q = Math.max(Math.abs(x - 215) - 263 + 8, Math.abs(w) - 57 + 8, Math.abs(u - 140) - 81.5 + 8); return Math.hypot(Math.max(Math.abs(x - 215) - 255, 0), Math.max(Math.abs(w) - 49, 0), Math.max(Math.abs(u - 140) - 73.5, 0)) + Math.min(q, 0) - 8; }, s);
    const case2 = S.extPoly([[-138, 0], [-140, 34], [-128, 66], [-96, 98], [96, 98], [128, 66], [140, 34], [138, 0]].map(([a, b]) => [a, b + zc]), 'x', BX[0], BX[1], 5);
    const ribs = sides.flatMap((s) => mains.map((x) => E.inB(S.beam([x, 54, 70], [x, 60, 214], 9, 14, 3), s))).concat(sides.flatMap((s) => [S.box([215, s * 143, zc + 6], [520, 14, 12], 4), E.inB(S.cyl([-40, 60, 128], [470, 60, 128], 12, 3), s), E.inB(S.box([215, 58, 214], [526, 16, 15], 5), s)])), bosses = sides.flatMap((s) => cyl.filter((c) => c.side === s).map((c) => E.inB(S.cyl([c.x + 50, 58, 150], [c.x + 50, 70, 150], 11, 2), s)));
    const valley = S.box([215, 0, zc + 112], [510, 92, 30], 8), body = S.smin(9, bankBox(1), bankBox(-1), case2, valley, ...ribs, ...bosses);
    const bays = m.pins.map((p) => S.cyl([p.x - 37, 0, zc], [p.x + 37, 0, zc], 88, 10)), jackets = (s) => E.inB((x, w, u) => { let d = 1e9; for (const c of m.pins.map((_, k) => e.banks.find((b) => b.side === s).x0 + k * 100)) d = Math.min(d, Math.hypot(x - c, w)); return Math.max(d - 53, 47.2 - d, 116 - u, u - 208, Math.abs(w) - 51); }, s);
    const f = S.sub(body, bores, ...bays, jackets(1), jackets(-1), S.cyl([BX[0] - 5, 0, zc], [BX[1] + 5, 0, zc], e.crank.main / 2 + 2), S.box([215, 0, zc - 60], [700, 400, 120]), S.cyl([-60, 0, zc + 116], [500, 0, zc + 116], 9));
    const P = E.part('block', 'Cylinder block', 'castings', 'Cast aluminium at the foundry that made Toyota’s Formula 1 blocks. The cylinder walls are sprayed on, so there are no iron liners, and each crank bay is sealed from the next.', { priority: 1, facts: { Material: 'aluminium', 'Bank angle': '72°', Bores: 'thermal-sprayed' }, xray: true, engExplode: [0, 0, 0, 0] });
    E.cast(P, f, { min: [-56, -215, zc - 6], max: [486, 215, zc + 232], h: 3, err: 0.2, cut, name: 'block', machined: [{ f: bores, mat: 'ground' }, { f: S.union(E.inB(S.plane([0, 0, 221.5], [0, 0, 1]), 1), E.inB(S.plane([0, 0, 221.5], [0, 0, 1]), -1)), mat: 'machined' }, { f: S.plane([-48, 0, 0], [-1, 0, 0]), mat: 'machined' }] });
    // bedplate
    const bed = S.smin(7, S.extPoly([[-138, 0], [-136, -40], [-112, -86], [112, -86], [136, -40], [138, 0]].map(([a, b]) => [a, b + zc]), 'x', BX[0], BX[1], 4), ...sides.flatMap((s) => [S.box([215, s * 143, zc - 6], [520, 14, 12], 4)]), ...mains.flatMap((x) => sides.map((s) => S.beam([x, s * 134, zc - 10], [x, s * 110, zc - 84], 8, 13, 3))));
    const fb = S.sub(bed, ...bays, S.cyl([BX[0] - 5, 0, zc], [BX[1] + 5, 0, zc], e.crank.main / 2 + 2), S.box([215, 0, zc + 60], [700, 400, 120]), ...m.pins.map((p) => S.box([p.x, 0, zc - 80], [60, 150, 40], 8)));
    E.cast(E.part('bedplate', 'Lower crankcase', 'castings', 'One stiff casting holds all six main bearings from below and keeps the crank bays separate.', { xray: true, engExplode: [0, 0, -330, 0.15] }), fb, { min: [-56, -156, zc - 92], max: [486, 156, zc + 4], h: 3, err: 0.2, cut, name: 'bedplate', machined: [{ f: S.plane([-48, 0, 0], [-1, 0, 0]), mat: 'machined' }] });
    E.part('main-bearings', 'Main bearings', 'bottom', 'Thin shells that carry the crank on a film of oil.', { priority: 3, engExplode: [0, 0, -180, 0.15] }).add(mains.map((x) => revolve([[x - 11, 29.1], [x + 11, 29.1], [x + 11, 31.4], [x - 11, 31.4]], 56).at(0, 0, zc)), 'bronze');
    const sump = S.smin(6, S.extPoly([[-112, -86], [-112, -100], [-84, -150], [84, -150], [112, -100], [112, -86]].map(([a, b]) => [a, b + zc]), 'x', -40, 470, 6), ...Array.from({ length: 13 }, (_, k) => S.box([-22 + k * 39, 0, zc - 150], [6, 190, 14], 2)), S.box([215, 0, zc - 90], [522, 244, 8], 3));
    E.cast(E.part('sump', 'Oil pan', 'oil', 'With a dry sump the pan only collects oil; pumps carry it straight to a separate tank. That lets the engine sit very low.', { facts: { Type: 'dry sump' }, engExplode: [0, 0, -470, 0.2] }), S.sub(sump, S.extPoly([[-104, -80], [-104, -99], [-79, -143], [79, -143], [104, -99], [104, -80]].map(([a, b]) => [a, b + zc]), 'x', -33, 463, 5)), { min: [-52, -130, zc - 162], max: [484, 130, zc - 80], h: 3, err: 0.2, cut, name: 'sump' });
  }
  { // cylinder heads with real chambers, ports and guides
    const hf = e.deck + 0.8, xr = [-48, 474], Fi = m.valveFrame('in'), Fe = m.valveFrame('ex');
    for (const s of sides) {
      const cs = cyl.filter((c) => c.side === s), nm = s > 0 ? 'right' : 'left', id = s > 0 ? 'r' : 'l', L = (w, u, x) => [x, w, u];
      const chamber = (c) => (x, w, u) => Math.max(Math.hypot(x - c.x, w) - 43.2, (w - Fi.head[0]) * Fi.a[0] + (u - Fi.head[1]) * Fi.a[1] - 0.8, (w - Fe.head[0]) * Fe.a[0] + (u - Fe.head[1]) * Fe.a[1] - 0.8, hf - 6 - u);
      const port = (c, k) => { const F = k === 'in' ? Fi : Fe, v = e.valve[k], q = k === 'in' ? -1 : 1, r = v.d / 2 - 2.6, end = k === 'in' ? [-74, 287] : [76, 262], mid = k === 'in' ? [-46, 258] : [50, 252]; const br = [-v.dx, v.dx].flatMap((dx) => { const a = [F.head[0] - F.a[0] * 1, F.head[1] - F.a[1] * 1], b = [F.head[0] + F.a[0] * 15, F.head[1] + F.a[1] * 15]; return [S.cyl(L(a[0], a[1], c.x + dx), L(F.head[0] + F.a[0] * 5, F.head[1] + F.a[1] * 5, c.x + dx), v.d / 2 - 1.6), S.capsule(L(...a, c.x + dx), L(...b, c.x + dx), r), S.capsule(L(...b, c.x + dx), L(...mid, c.x + dx * 0.55), r, r + 0.5)]; }); void q; const oval = [-0.5, 0.5].map((g) => S.capsule(L(...mid, c.x + g * v.dx * 1.05), L(...end, c.x + g * v.dx * 0.8), r + 0.5, k === 'in' ? 20 : 16.5)); return S.smin(7, ...br, ...oval); };
      const guides = (c, k) => { const F = k === 'in' ? Fi : Fe, v = e.valve[k]; return [-v.dx, v.dx].map((dx) => S.cyl(L(F.head[0] + F.a[0] * 24, F.head[1] + F.a[1] * 24, c.x + dx), L(F.head[0] + F.a[0] * 130, F.head[1] + F.a[1] * 130, c.x + dx), 5.6)); };
      const wells = (c, k) => { const F = k === 'in' ? Fi : Fe, v = e.valve[k], a = v.len - 46; return [-v.dx, v.dx].map((dx) => S.cyl(L(F.head[0] + F.a[0] * a, F.head[1] + F.a[1] * a, c.x + dx), L(F.head[0] + F.a[0] * 140, F.head[1] + F.a[1] * 140, c.x + dx), 15.4)); };
      const body = S.smin(8, S.box([213, 1, (hf + 300) / 2], [522, 146, 300 - hf], 7), S.box([213, 1, 312], [522, 146, 26], 7), ...cs.map((c) => S.cyl([c.x, 60, 262], [c.x, 78, 262], 27, 3)), ...cs.map((c) => S.beam([c.x, -56, 270], [c.x, -76, 289], 62, 40, 6)), S.box([213, 72, 236], [522, 12, 22], 4));
      const f = S.sub(body, S.box([213, 1, 330], [508, 132, 60], 5), ...cs.flatMap((c) => [chamber(c), port(c, 'in'), port(c, 'ex'), ...guides(c, 'in'), ...guides(c, 'ex'), ...wells(c, 'in'), ...wells(c, 'ex'), S.cyl([c.x, 0, 230], [c.x, 0, 262], 6.6), S.cyl([c.x, 0, 257], [c.x, 0, 340], 12.4)]), ...[-1, 0, 1, 2, 3, 4].map((k) => S.box([e.banks[s > 0 ? 0 : 1].x0 + 50 + k * 100, 0, 248], [18, 92, 26], 8)), S.box([213, 0, 200], [700, 300, 2 * (hf - 200)]));
      const P = E.part(`head-${id}`, `Cylinder head, ${nm} bank`, 'castings', 'Machined by Yamaha: four valves per cylinder, a central spark plug and short exhaust ports that keep heat out of the coolant.', { priority: 1, facts: { Material: 'aluminium', Valves: '20 per head', Chambers: 'fully machined' }, xray: true, engExplode: [0, s * 200, 270, 0.2] });
      const Fv = E.inB(f, s), corners = [[-80, 215], [84, 215], [-90, 330], [84, 330]].map(([w, u]) => E.p(s, 0, w, u)), ys = corners.map((q) => q[1]), zs = corners.map((q) => q[2]);
      E.cast(P, Fv, { min: [xr[0] - 6, Math.min(...ys) - 4, Math.min(...zs) - 4], max: [xr[1] + 6, Math.max(...ys) + 4, Math.max(...zs) + 4], h: 2.7, err: 0.16, cut: s < 0 ? cut : null, name: 'head', machined: [{ f: E.inB(S.plane([0, 0, hf], [0, 0, -1]), s), mat: 'machined' }, { f: E.inB(S.plane([0, 0, 325], [0, 0, 1]), s), mat: 'machined' }, { f: E.inB(S.union(...cs.map((c) => chamber(c))), s), mat: 'ground' }] });
      // guides, seats (bronze / sintered) — kept in both views
      const G = E.part('guides', 'Valve guides and seats', 'valvetrain', 'Bronze guides keep the valves straight; hard seats take the closing impact.', { priority: 3, engExplode: [0, 0, 120, 0.2] });
      for (const c of cs) for (const k of ['in', 'ex']) for (const x of E.valveXs(c, k)) { const V = E.vf(s, k), v = e.valve[k], M = M4.mul(V.mat(x), new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, -v.len, 0, 0, 0, 1)); G.add(revolve([[23, v.stem / 2 + 0.1], [23, 5.4], [v.len - 42, 5.4], [v.len - 40, 4.6], [v.len - 40, v.stem / 2 + 0.1]], 20).apply(M), 'bronze').add(revolve([[1.6, v.d / 2 - 0.6], [6.4, v.d / 2 - 4.2], [6.4, v.d / 2 + 1.4], [0.8, v.d / 2 + 1.4]], 40).apply(M), 'darkSteel'); }
      // cam carriers: one per cylinder
      const [iw, iu] = m.camCentre('in'), [ew, eu] = m.camCentre('ex'), CR = E.part('cam-carriers', 'Cam carriers', 'castings', 'Every cylinder has its own small carrier for its two camshafts, a lighter answer than one long casting.', { priority: 2, facts: { Count: '10' }, engExplode: [0, 0, 380, 0.35] });
      const car = S.sub(S.smin(5, S.box([0, 0, 306], [17, 118, 34], 3), S.cyl([-8.5, iw, iu], [8.5, iw, iu], 23, 2), S.cyl([-8.5, ew, eu], [8.5, ew, eu], 23, 2), S.box([0, iw, 332], [17, 34, 50], 3), S.box([0, ew, 332], [17, 34, 50], 3)), S.cyl([-20, iw, iu], [20, iw, iu], e.valve.in.base - 0.2), S.cyl([-20, ew, eu], [20, ew, eu], e.valve.ex.base - 0.2), S.cyl([0, 0, 280], [0, 0, 400], 13.5));
      const cgm = S.mesh(car, { min: [-12, -66, 284], max: [12, 70, 386], h: 1.8, err: 0.1 }), cbolts = merge(...[iw - 19, iw + 19, ew - 19, ew + 19].map((w, k) => bolt(6, 0).apply(M4.mul(M4.t(0, w, (k < 2 ? iu : eu) + 11), M4.ry(Math.PI / 2))))), bm = E.B(s);
      for (const c of cs) CR.add(cgm.at(c.x, 0, 0).apply(bm), 'castAlFine').add(cbolts.at(c.x, 0, 0).apply(bm), 'zinc');
      // head cover: two humps, ribs, gloss black
      const hump = (w, u, r) => S.cyl([-44, w, u], [470, w, u], r, 10), covO = S.smin(14, S.box([213, 1, 338], [522, 146, 30], 9), hump(iw, iu, 29), hump(ew, eu, 29), S.box([213, 1, 352], [500, 70, 40], 10)), covI = S.smin(12, S.box([213, 1, 332], [512, 136, 40], 6), hump(iw, iu, 25), hump(ew, eu, 25)), rb = Array.from({ length: 17 }, (_, k) => S.inter(S.box([-20 + k * 29, 40, 350], [4.5, 74, 110], 1.5), S.offset(covO, 3.5)));
      const cov = S.sub(S.smin(3, covO, ...rb), covI, S.box([213, 0, 300], [700, 400, 50]), S.box([213, 0, 397], [472, 34, 50], 8), ...cs.map((c) => S.cyl([c.x, 0, 320], [c.x, 0, 420], 13)));
      const PC = E.part(`cover-${id}`, `Head cover, ${nm} bank`, 'castings', 'Cast in magnesium to keep weight off the top of the engine.', { facts: { Material: 'magnesium' }, xray: true, engExplode: [0, s * 260, 470, 0.4] }), c2 = [[-82, 320], [84, 320], [-82, 396], [84, 396]].map(([w, u]) => E.p(s, 0, w, u));
      E.cast(PC, E.inB(cov, s), { min: [-56, Math.min(...c2.map((q) => q[1])) - 4, Math.min(...c2.map((q) => q[2])) - 4], max: [482, Math.max(...c2.map((q) => q[1])) + 4, Math.max(...c2.map((q) => q[2])) + 4], h: 2.7, err: 0.16, mat: 'gloss', section: 'sectionBlue', cut: s < 0 ? cut : null, name: 'cover' });
      PC.add(Array.from({ length: 12 }, (_, k) => bolt(6, 0).apply(M4.mul(M4.t(-36 + Math.floor(k / 2) * 98, k % 2 ? 70 : -68, 330), M4.ry(Math.PI / 2))).apply(bm)), 'zinc', { tag: s < 0 ? 'full' : null });
      // spark plugs and coils
      const SP = E.part('spark-plugs', 'Spark plugs', 'ignition', 'Small iridium-tipped plugs in the centre of each chamber.', { priority: 2, facts: { Count: '10', Type: 'Denso PK22' }, engExplode: [0, 0, 560, 0.45] }), CO = E.part('coils', 'Ignition coils', 'ignition', 'One coil per plug, so every spark can be timed on its own.', { priority: 2, facts: { Count: '10' }, engExplode: [0, 0, 700, 0.5] }), up = (g, x) => g.apply(M4.mul(M4.t(x, 0, 0), M4.ry(-Math.PI / 2))).apply(bm);
      for (const c of cs) { SP.add(up(merge(cylX(6, 238, 262, { seg: 24 }), revolve([[262, 0], [262, 8.4], [266, 9.6], [274, 9.6], [276, 7], [276, 0]], 6), revolve([[231.2, 1.6], [237.5, 1.6], [237.5, 2.6], [231.2, 2.6]], 12)), c.x), 'zinc').add(up(merge(revolve([[276, 0], [276, 5.6], [300, 4.8], [300, 0]], 28), cylX(1.7, 233.4, 238.4)), c.x), 'ceramic'); CO.add(up(merge(cylX(10.8, 292, 376, { c: 1, seg: 28 }), box(388, 0, 0, 26, 34, 30, 4), box(388, 0, 22, 18, 20, 18, 3)), c.x), 'plastic'); }
      // gasket
      const go = [[xr[0], -60], [xr[1], -60], [xr[1], 60], [xr[0], 60]]; E.part('gaskets', 'Head gaskets', 'castings', 'Multi-layer steel gasket that seals gas, oil and water.', { priority: 3, engExplode: [0, 0, 130, 0.15] }).add(extrude(go, 0.8, { holes: cs.map((c) => poly.circle(44.3, 48, c.x, 0)) }).at(0, 0, e.deck).apply(bm), 'steel', { tag: s < 0 ? 'full' : null });
      if (s < 0) { const half = [[xr[0], -60], [xr[1], -60], [xr[1], 0]]; for (const c of cs.slice().reverse()) for (let k = 0; k <= 16; k++) { const a = (k / 16) * Math.PI; half.push([c.x + 44.3 * Math.cos(a), -44.3 * Math.sin(a)]); } half.push([xr[0], 0]); E.part('gaskets').add(extrude(half, 0.8).at(0, 0, e.deck).apply(bm), 'steel', { tag: 'cut' }); }
    }
  }
  { // timing cover with its ribbed bell
    const hullP = (s, g = 0) => poly.hullOfCircles([[s * iy, iz, 62 + g], [s * cEx[0], cEx[1], 45 + g], [s * cIn[0], cIn[1], 45 + g]], 20).map(([a, b]) => [a, b + zc]), base = (g) => S.smin(18, S.extPoly(hullP(1, g), 'x', -98 - g, -48, 5), S.extPoly(hullP(-1, g), 'x', -98 - g, -48, 5), S.cyl([-98 - g, 0, zc], [-48, 0, zc], 116 + g, 6)), O = base(0), I = S.offset(base(-7), 0), rr = Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * TAU; return S.beam([-100, 44 * Math.cos(a), zc + 44 * Math.sin(a)], [-98, 104 * Math.cos(a), zc + 104 * Math.sin(a)], 5, 12, 2, [1, 0, 0]); });
    const f = S.sub(S.smin(4, O, S.cyl([-103, 0, zc], [-90, 0, zc], 46, 3), ...rr, ...sides.flatMap((s) => [S.beam([-99, s * 40, zc + 60], [-99, s * 205, zc + 280], 6, 10, 2, [1, 0, 0]), S.cyl([-104, s * 88, zc + 128], [-90, s * 88, zc + 128], 17, 2)])), S.sub(I, S.box([-52, 0, zc + 100], [9, 700, 900])), S.cyl([-120, 0, zc], [-40, 0, zc], 30), S.box([-30, 0, zc + 100], [36, 800, 900]));
    const P = E.part('timing-cover', 'Timing cover', 'castings', 'Encloses the gears and chains. A plate on it names the engineer who built this engine by hand.', { facts: { Built: 'by one engineer per engine' }, xray: true, engExplode: [-760, 0, 60, 0.15] });
    E.cast(P, f, { min: [-112, -300, zc - 124], max: [-46, 300, zc + 366], h: 2.8, err: 0.18, cut: cutFront, name: 'timing cover' });
    sc.extra.decals = { ...(sc.extra.decals || {}), 'lfa-plate': { text: ['YAMAHA', 'Assembled by'], bg: '#c9ccd0', color: '#20242a', w: 512, h: 256, font: '600 74px Jost' } };
  }

  // ================================================================ induction: ten throttles, trumpets, surge tank
  const px = (s) => cyl.filter((c) => c.side === s).map((c) => c.x), flangeI = E.p(1, 0, -74, 288), ty = flangeI[1] - 4, tz = flangeI[2] + 40;
  {
    const TB = E.part('throttles', 'Individual throttles', 'intake', 'Ten butterflies, one for each cylinder, right beside the intake valves. The engine answers the pedal twice as fast as with a single throttle.', { priority: 1, facts: { Count: '10', Control: 'electronic' }, engExplode: [0, 0, 560, 0.45] }), IN = E.part('injectors', 'Fuel injectors and rails', 'fuel', 'Twelve-hole injectors spray fuel into each intake port, just upstream of the valves.', { priority: 2, facts: { Count: '10', Type: 'port injection' }, engExplode: [0, 0, 470, 0.4] }), TR = E.part('trumpets', 'Intake trumpets', 'intake', 'Polished bell-mouths whose length tunes the pressure waves that ram air into the cylinders.', { priority: 2, engExplode: [0, 0, 690, 0.5] });
    for (const s of sides) {
      const n = s > 0 ? 'R' : 'L', y = s * ty; TB.node(`throttle:${n}`, M4.t(0, y, tz));
      for (const x of px(s)) {
        const a = E.p(s, x, -72, 286.5), path = spline([a, [x, a[1] - s * 2.5, a[2] + 16], [x, y, tz - 22]], 14); TB.add(sweep(path, (t) => lerp(25, 30, t), { seg: 36 }), 'castAlFine');
        TB.add(revolve([[-24, 26], [-24, 33], [-18, 34], [-16, 31.5], [16, 31.5], [18, 34], [25, 34], [25, 26]], 48).apply(M4.ry(-Math.PI / 2)).at(x, y, tz), 'castAlFine').add([-1, 1].map((q) => cylX(9, 28, 39, { c: 1 }).apply(M4.ry(q > 0 ? 0 : Math.PI)).at(x, y, tz)), 'castAlFine');
        TB.add([cylX(25.6, -0.8, 0.8, { seg: 48 }).apply(M4.ry(Math.PI / 2)).at(x, 0, 0), box(x, 0, 0, 40, 5, 3.4, 1)], 'brass', { node: `throttle:${n}` });
        const bell = [[25, 26], [40, 26.4], [60, 28.5], [74, 33], [82, 40], [85, 45], [87.5, 45.5], [86, 41], [80, 36.5], [70, 32.4], [56, 30.2], [25, 29]]; TR.add(revolve(bell, 56).apply(M4.ry(-Math.PI / 2)).at(x, y, tz), 'polished');
        const tip = E.p(s, x, -52, 268), top = v3.add(tip, [0, s * -34, 40]); void top; const dirV = v3.norm([0, -s * 0.74, 0.62]); IN.add(rod(tip, v3.mad(tip, dirV, 30), 5.2), 'plastic').add(rod(v3.mad(tip, dirV, 24), v3.mad(tip, dirV, 48), 7.4, { c: 1 }), 'plastic').add(rod(v3.mad(tip, dirV, 46), v3.mad(tip, dirV, 56), 6), 'brass');
      }
      TB.add(cylX(4.4, px(s)[0] - 44, px(s)[4] + 44, { seg: 20 }), 'steel', { node: `throttle:${n}` });
      const tip = E.p(s, 0, -52, 268), rr = v3.mad(tip, v3.norm([0, -s * 0.74, 0.62]), 62); IN.add(cylX(9, px(s)[0] - 34, px(s)[4] + 40, { c: 2, seg: 28 }).at(0, rr[1], rr[2]), 'aluminium');
      // throttle motor in its champagne dome at the front of the vee
      const mx = -44; TB.add(S.mesh(S.smin(8, S.sphere([mx - 26, s * 46, tz + 30], 36), S.cyl([mx - 26, s * 46, tz - 6], [mx - 26, s * 46, tz + 30], 36, 4), S.box([mx - 4, s * 60, tz + 4], [60, 44, 40], 8), S.cyl([mx - 30, s * 46, tz + 60], [mx - 30, s * 46, tz + 69], 13, 1)), { h: 2.6 }), 'champagne');
    }
  }
  { // surge tank (resin), cut open on the left
    const plan = [[88, 0], [96, 120], [150, 196], [300, 226], [430, 214], [492, 150], [504, 0]], P2 = plan.concat(plan.slice(1, -1).reverse().map(([x, y]) => [x, -y])), d2 = S.poly2(P2), zb = tz + 74, zt = 818;
    const O = (x, y, z) => { const t = (z - zb) / (zt - zb), dr = Math.max(0, t - 0.25) * 66 + Math.max(0, t - 0.72) * 90, d = d2(x, y) + dr, h = Math.abs(z - (zb + zt) / 2) - (zt - zb) / 2, a = Math.max(d + 6, 0), b = Math.max(h + 6, 0); return (Math.min(Math.max(d + 6, h + 6), 0) + Math.hypot(a, b) - 6) * 0.8; };
    const inlet = sides.map((s) => S.cyl([392, s * 190, zb + 46], [404, s * 262, zb + 40], 47, 3)), ribs = Array.from({ length: 4 }, (_, k) => S.inter(S.box([240, 0, zb + 18 + k * 17], [560, 640, 7], 2.5), (x, y, z) => Math.max(O(x, y, z) - 4.5, x - 330))), body = S.smin(6, O, ...inlet, ...[-1, 1].map((q) => S.inter(S.box([300, q * 52, 760], [330, 9, 140], 3), (x, y, z) => O(x, y, z) - 5)));
    const holes = sides.flatMap((s) => px(s).map((x) => S.cyl([x, s * ty, zb - 20], [x, s * ty, zb + 12], 46.5))), I = (x, y, z) => O(x, y, z) + 5, f = S.sub(S.union(body, ...ribs), I, ...holes, ...sides.map((s) => S.cyl([388, s * 150, zb + 46], [408, s * 290, zb + 39], 42)));
    const P = E.part('surge-tank', 'Surge tank', 'intake', 'The V10’s voice: Yamaha tuned the walls of this air chamber like the soundboard of a guitar, and a duct carries the note into the cabin.', { priority: 1, facts: { Material: 'resin', Peak: 'about 600 Hz near 9,000 rpm' }, xray: true, engExplode: [0, 0, 900, 0.55] });
    E.cast(P, f, { min: [78, -284, zb - 8], max: [514, 284, zt + 8], h: 3, err: 0.22, mat: 'charcoal', section: 'sectionBlue', cut: (x, y) => y + 14, name: 'surge tank' });
    P.add(box(300, 0, zt + 1.4, 100, 55, 3, 1), 'champagne', { tag: 'full' });
    // ducts and air cleaners
    const mkD = (q) => E.part(`air-duct-${q}`, `Intake duct, ${q === 'r' ? 'right' : 'left'}`, 'intake', 'The primary duct breathes at all speeds; a second one opens at high revs. Its porous wall lets the deep notes out.', { priority: 2, cutHide: q === 'l', engExplode: [-200, q === 'r' ? 160 : -160, 620, 0.5] }), mkA = (q) => E.part(`air-cleaner-${q}`, `Air cleaner, ${q === 'r' ? 'right' : 'left'}`, 'intake', 'One of two filters fed straight from the slot under the bonnet lip.', { priority: 2, cutHide: q === 'l', facts: { Count: '2' }, engExplode: [-460, 0, 300, 0.4] });
    for (const s of sides) {
      const D = mkD(s > 0 ? 'r' : 'l'), A = mkA(s > 0 ? 'r' : 'l');
      const path = spline([[401, s * 246, zb + 41], [398, s * 292, zb + 34], [340, s * 332, zb + 26], [200, s * 340, zb + 10], [40, s * 330, zb - 14], [-110, s * 304, zb - 40], [-236, s * 262, zb - 66]], 48); D.add(sweep(path, (t) => 46 + 5 * smooth(0.1, 0.3, t), { seg: 40, caps: false }), 'satinBlack');
      const at = (k) => path[k], bl = (a, b2) => { const L = v3.dist(at(a), at(b2)); return bellows(0, L, 52, 52, 6, 6, 40).apply(M4.axisX(at(a), v3.sub(at(b2), at(a)))); }; D.add(bl(34, 39), 'rubber').add([8, 33, 40].map((k) => torusX(53.5, 2.4, 0, 48, 8).apply(M4.axisX(at(k), v3.sub(at(k + 1), at(k))))), 'polished');
      const top = (x, y = 0) => 634 + ((x + 760) / 480) * 118 - Math.max(0, y - 190) * 0.33, ab = (x, y, z) => { const yy = y * s, tz = top(x, yy), q = Math.max(Math.abs(x + 520) - 236, Math.abs(yy - 244) - 204, z - tz + 6, 520 - z + (x + 520) * 0.08); return (Math.hypot(Math.max(Math.abs(x + 520) - 226, 0), Math.max(Math.abs(yy - 244) - 194, 0), Math.max(z - tz + 16, 0), Math.max(530 - z, 0)) + Math.min(q + 10, 0) - 10) * 0.95; };
      const rib2 = Array.from({ length: 4 }, (_, k) => S.inter(S.box([-520, s * (112 + k * 88), 640], [420, 12, 260], 4), S.offset(ab, 5))); A.add(S.mesh(S.union(ab, ...rib2), { min: [-770, s > 0 ? 28 : -460, 500], max: [-270, s > 0 ? 460 : -28, 770], h: 4, err: 0.3 }), 'charcoal').add(Array.from({ length: 8 }, (_, k) => { const x = -724 + Math.floor(k / 2) * 134, y = s * (k % 2 ? 424 : 62); return bolt(7, 0).apply(M4.mul(M4.t(x, y, top(x, Math.abs(y)) - 4), M4.ry(Math.PI / 2))); }), 'zinc');
    }
  }

  // ================================================================ exhaust
  for (const s of sides) {
    const nm = s > 0 ? 'right' : 'left', X = E.part(`manifold-${s > 0 ? 'r' : 'l'}`, `Exhaust manifold, ${nm} bank`, 'exhaust', 'Five stainless pipes of equal length join in one collector, so the pulses arrive evenly spaced. That is where the V10’s howl begins.', { priority: 1, facts: { Layout: '5 into 1', Material: 'stainless steel' }, cutHide: s < 0, engExplode: [0, s * 420, -60, 0.3] });
    const xs = px(s), fl = xs.map((x) => E.p(s, x, 78, 262)), out = v3.norm(v3.sub(E.p(s, 0, 79, 262), E.p(s, 0, 78, 262))), col = [xs[4] + 36, s * 214, zc - 52];
    xs.forEach((x, k) => { const a = fl[k], ring = (k * TAU) / 5 + 0.5, ce = [col[0] - 26, col[1] + 24 * Math.cos(ring), col[2] + 24 * Math.sin(ring)], bulge = 58 + 16 * Math.sin(k * 1.7), pts = [a, v3.mad(a, out, 34), [lerp(x, ce[0], 0.2) + 6, s * (fl[k][1] * s + bulge * 0.75), a[2] - 62 - k * 3], [lerp(x, ce[0], 0.55), s * (246 + 22 * (k % 2) + 6 * (4 - k)), zc + 26 - (4 - k) * 14], [ce[0] - 58, lerp(s * 236, ce[1], 0.75), lerp(zc - 20, ce[2], 0.8)], ce, [ce[0] + 20, ce[1] - (ce[1] - col[1]) * 0.35, ce[2] - (ce[2] - col[2]) * 0.35]];
      X.add(sweep(spline(pts, 46), 19.5, { seg: 28 }), k % 2 ? 'stainless' : 'stainlessHeat').add(extrude(poly.hullOfCircles([[-31, 0, 9], [31, 0, 9], [0, 0, 26]], 14), 9, { bevel: 1 }).apply(M4.mul(E.B(s), M4.t(x, 74.5, 262), M4.axisZ([0, 0, 0], [0, 1, 0], [1, 0, 0]))), 'steel').add([-1, 1].map((q) => bolt(8, 0).apply(M4.mul(E.B(s), M4.t(x + q * 31, 84, 262), M4.axisX([0, 0, 0], [0, -1, 0])))), 'copper'); });
    X.add(sweep([[col[0] - 14, col[1], col[2]], [col[0] + 8, col[1], col[2]], [col[0] + 60, col[1] - s * 14, col[2] - 6], [col[0] + 104, col[1] - s * 34, col[2] - 14]], (t) => lerp(47, 33, smooth(0.05, 0.6, t)), { seg: 40 }), 'stainlessHeat');
    const shield = S.sub(S.shell(S.inter(S.box([230, s * 268, zc + 74], [470, 120, 230], 40), S.plane([0, 0, zc - 30], [0, s * -0.2, -1])), 2.2), S.box([230, s * 190, zc + 70], [520, 120, 300])); void shield;
  }

  // ================================================================ pumps, filter, accessories
  {
    const [py, pz] = e.rear.pump, R = E.part('oil-pump', 'Oil pump pack', 'oil', 'One pressure pump and several scavenge pumps in a row on a single shaft. They empty each crank bay and feed the bearings.', { priority: 1, facts: { System: 'dry sump' }, engExplode: [0, 320, -120, 0.2] }), y = py, z = zc + pz;
    const stages = Array.from({ length: 5 }, (_, k) => S.cyl([146 + k * 62, y + 4, z], [200 + k * 62, y + 4, z], 45, 6)), f = S.smin(9, ...stages, S.cyl([140, y + 4, z], [474, y + 4, z], 34, 4), S.box([300, y - 34, z + 10], [330, 26, 74], 6), ...Array.from({ length: 5 }, (_, k) => S.cyl([172 + k * 62, y + 20, z + 30], [172 + k * 62, y + 40, z + 62], 14, 3)));
    E.cast(R, f, { min: [130, y - 56, z - 56], max: [484, y + 64, z + 76], h: 3, err: 0.2, mat: 'castAlFine', name: 'oil pump' }); R.add(Array.from({ length: 12 }, (_, k) => bolt(7, 0).at(139, y + 4 + 37 * Math.cos((k * TAU) / 6), z + 37 * Math.sin((k * TAU) / 6))).slice(0, 6), 'zinc');
    R.add(sweep(filletPath([[170, y + 34, z + 58], [170, y + 58, z + 96], [470, y + 64, z + 104], [520, y + 70, z + 130]], 24), 13, { seg: 24 }), 'aluminium');
    const W = E.part('water-pump', 'Water pump', 'cooling', 'A large centrifugal pump sends coolant through long aluminium pipes to the two radiators at the back of the car.', { priority: 1, facts: { Radiators: 'behind the rear axle' }, engExplode: [0, -320, -120, 0.2], cutHide: true }), yl = -py - 4;
    const g = S.smin(9, S.cyl([330, yl, z], [398, yl, z], 58, 14), S.cyl([398, yl, z], [474, yl, z], 40, 5), S.capsule([366, yl - 6, z + 30], [330, yl - 44, z + 92], 25), S.capsule([340, yl, z], [262, yl, z], 27), S.cyl([200, yl + 6, z], [266, yl + 6, z], 44, 6), S.cyl([140, yl + 6, z], [196, yl + 6, z], 44, 6), S.box([300, yl + 38, z + 10], [330, 26, 74], 6));
    E.cast(W, g, { min: [130, yl - 90, z - 66], max: [484, yl + 60, z + 126], h: 3, err: 0.2, mat: 'castAlFine', name: 'water pump' });
    // oil filter + cooler
    E.part('oil-filter', 'Oil filter', 'oil', 'Cleans the oil on its way to the bearings.', { priority: 3, engExplode: [0, 420, -200, 0.25] }).add([revolve([[96, 0], [96, 36], [100, 39], [176, 39], [182, 34], [182, 0]], 48), polarX(box(108, 39, 0, 14, 3, 6, 0.6), 14)].map((q) => q.at(0, y + 8, z - 16)), 'blackSteel');
    E.part('oil-cooler', 'Oil cooler in the vee', 'cooling', 'A water-cooled plate stack hidden between the cylinder banks.', { priority: 3, facts: { Place: 'V-bank' }, engExplode: [0, 0, 420, 0.35] }).add(Array.from({ length: 11 }, (_, k) => box(215, 0, zc + 146 + k * 5, 330, 66, 3.6, 1.5)), 'aluminium').add([box(215, 0, zc + 172, 320, 58, 54, 2)], 'castAl');
  }
  { // front accessories and belt
    const BT = e.belt, W = BT.wheels, L = loop(W), P = E.part('belt', 'Accessory belt', 'accessories', 'One ribbed belt drives the alternator and the air-conditioning compressor. Steering and brakes are electric.', { priority: 2, engExplode: [-900, 0, 0, 0.2], ao: 'moving' });
    const N = Math.round(L.len / 6), pts = []; for (let k = 0; k < N; k++) { const q = L.at((k / N) * L.len); pts.push([BT.x, q[0], zc + q[1]]); } P.add(sweep(pts, 1, { closed: true, profile: poly.rect(5, 19, 1.4, 3), up: [0, -Math.cos(L.at(0)[2] + Math.PI / 2), -Math.sin(L.at(0)[2] + Math.PI / 2)] }), 'rubber', { ao: false });
    sc.extra.belts.main = { x: BT.x, wheels: W, len: L.len, r0: 66 };
    const marks = []; for (let k = 0; k < 14; k++) marks.push(M4.t(0, 0, 0)); P.inst('beltmark:main', box(0, 0, 0, 7, 0.5, 9, 0), 'white', Array.from({ length: 12 }, (_, k) => { const q = L.at((k / 12) * L.len); return M4.mul(M4.t(BT.x, q[0], zc + q[1]), M4.rx(q[2])); }), { ao: false });
    const pulley = (r, w = 20, grooved = true) => { const pr = [[-w / 2, r * 0.5], [-w / 2, r]]; if (grooved) for (let k = 0; k < 6; k++) pr.push([-w / 2 + 1.6 + k * 3, r], [-w / 2 + 3.1 + k * 3, r - 3]); pr.push([w / 2, r], [w / 2, r * 0.5]); return revolve(pr, 72); };
    for (const w of W) { if (w.id === 'crank') continue; const nm = { alternator: ['Alternator', 'Makes 2,640 watts for the car’s electric pumps, steering and brakes.'], compressor: ['Air-conditioning compressor', 'Pumps refrigerant for the cabin cooling.'], 'idler-r': ['Belt idlers and tensioner', 'Keep the belt wrapped around every pulley.'], 'idler-l': ['Belt idlers and tensioner', ''], tensioner: ['Belt idlers and tensioner', ''] }[w.id], part = E.part(w.id === 'alternator' || w.id === 'compressor' ? w.id : 'belt-idlers', nm[0], 'accessories', nm[1], { priority: 2, cutHide: w.id === 'compressor', engExplode: [-560, w.c[0] * 1.2, 0, 0.15], ao: 'moving' }), at = M4.t(BT.x, w.c[0], zc + w.c[1]);
      part.node(`belt:${w.id}`, at).add(merge(pulley(w.r - (w.out ? 2.5 : 2.5) + (w.out ? 0 : 0), 21, !w.out), cylX(w.r * 0.52, -4, 5), polarX(box(0, w.r * 0.32, 0, 8, w.r * 0.36, 8, 1), 5)), w.id === 'compressor' ? 'blackSteel' : 'steel', { node: `belt:${w.id}` }).add(bolt(10, 0).at(-6, 0, 0), 'zinc', { node: `belt:${w.id}` });
      if (w.id === 'alternator') { const x0 = -122, c = [w.c[0], zc + w.c[1]]; part.add(S.mesh(S.sub(S.smin(5, S.cyl([x0, ...c], [x0 + 118, ...c], 66, 9), S.cyl([x0 + 112, ...c], [x0 + 136, ...c], 48, 5), S.box([x0 + 50, c[0] - 58, c[1] + 40], [40, 46, 26], 5), S.box([x0 + 50, c[0] - 40, c[1] - 62], [40, 60, 24], 5)), ...Array.from({ length: 18 }, (_, k) => { const a = (k / 18) * TAU; return S.beam([x0 - 4, c[0] + 34 * Math.cos(a), c[1] + 34 * Math.sin(a)], [x0 + 5, c[0] + 56 * Math.cos(a), c[1] + 56 * Math.sin(a)], 7, 30, 2, [1, 0, 0]); }), S.cyl([x0 + 30, ...c], [x0 + 86, ...c], 100).bs ? S.sub(S.cyl([x0 + 40, ...c], [x0 + 80, ...c], 90), S.cyl([x0 + 38, ...c], [x0 + 82, ...c], 61)) : S.sphere([0, 0, 0], 0.1)), { min: [x0 - 6, c[0] - 100, c[1] - 90], max: [x0 + 140, c[0] + 74, c[1] + 74], h: 2.6 }), 'castAlFine').add(cylX(62.5, x0 + 41, x0 + 79, { seg: 72 }).at(0, ...c), 'darkSteel'); }
      if (w.id === 'compressor') { const x0 = -118, c = [w.c[0], zc + w.c[1]]; part.add(S.mesh(S.smin(7, S.cyl([x0, ...c], [x0 + 60, ...c], 57, 8), S.cyl([x0 + 56, ...c], [x0 + 176, ...c], 52, 10), S.box([x0 + 110, c[0] + 34, c[1] + 40], [110, 40, 34], 6), S.box([x0 + 110, c[0] + 40, c[1] - 36], [110, 40, 30], 6), S.cyl([x0 + 150, c[0] - 10, c[1] + 40], [x0 + 150, c[0] - 10, c[1] + 70], 20, 3)), { h: 3 }), 'satinBlack'); }
      if (w.id !== 'alternator' && w.id !== 'compressor') part.add([cylX(11, BT.x + 4, -96, { c: 1 }).at(0, w.c[0], zc + w.c[1])], 'castAlFine');
    }
    E.part('starter', 'Starter motor', 'accessories', 'Turns the flywheel’s ring gear to start the engine.', { priority: 3, facts: { Power: '1.7 kW' }, engExplode: [220, -260, -40, 0.2], cutHide: true }).add([cylX(38, 330, 452, { c: 5 }).at(0, -112, zc + 118), cylX(20, 350, 470, { c: 3 }).at(0, -158, zc + 128), revolve([[452, 0], [452, 36], [500, 26], [512, 26], [512, 0]], 40).at(0, -112, zc + 118)], 'blackSteel').add(gear({ z: 11, m: 2.25, w: 14, bore: 5 }).at(508, -112, zc + 118), 'steel');
    // engine mounts
    for (const s of sides) E.part(`engine-mount-${s > 0 ? 'r' : 'l'}`, 'Engine mount', 'castings', 'Two mounts here and two on the gearbox hold the whole powertrain. The torque tube makes it one stiff unit.', { priority: 3, cutHide: s < 0, engExplode: [0, 0, -300, 0.2] }).add(S.mesh(S.smin(8, S.beam([140, s * 136, zc + 10], [140, s * 262, zc + 6], 74, 40, 6, [0, 0, 1], 60, 26), S.cyl([140, s * 268, zc - 28], [140, s * 268, zc + 20], 36, 4)), { h: 3 }), 'castAl').add(cylX(33, 0, 26, { c: 4 }).apply(M4.mul(M4.t(140, s * 268, zc - 54), M4.ry(-Math.PI / 2))), 'rubber');
  }
  void Geo; void sphere; void shaft; void splitOn; void chainLoop;
}
