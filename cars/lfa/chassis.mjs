// Lexus LFA running gear: BBS forged wheels, Potenza tyres, carbon-ceramic brakes, suspension, steering.
import { M4, box, clamp, cylX, extrude, lerp, merge, poly, rod, smooth, spline, sweep, v3, bellows, TAU } from '../lib/geo.mjs';
import * as S from '../lib/sdf.mjs';
import { brakeDisc, caliper, centreCap, loftSpoke, sidewallRing, tyre, wheelBolts, wheelLoft } from '../lib/running.mjs';
import { addCorner, mir } from '../lib/corner.mjs';
import { chassis as C } from './spec.mjs';

export async function buildChassis(sc) {
  // --- wheels: five pairs of near-parallel spokes, a bolt at the root of every pair
  const mk = (width, mount, hubFace) => {
    const w = (width * 25.4) / 2, rimFace = w - 1;
    // ten spokes in five near-parallel pairs, flared into the hub and into the barrel
    const face = (t) => lerp(hubFace - 3, rimFace - 1, smooth(0, 1, t) * 0.55 + t * 0.45), one = (s) => loftSpoke({ rEnd: 241, line: (t) => [lerp(52, 236, t), s * lerp(38.5, 57.5, t), face(clamp((t - 0.1) / 0.9, 0, 1)) - 16 * (1 - smooth(0.02, 0.17, t))], sec: (t) => ({ w: 14.2 + 13 * (1 - smooth(0, 0.42, t)) + 7.5 * smooth(0.74, 1, t), wb: 11 + 10 * (1 - smooth(0, 0.4, t)) + 9 * smooth(0.7, 1, t), th: lerp(52, 34, t), b: 3.2, d: 3.4, c: 1.2, skew: s * 2.4 }) });
    return { g: wheelLoft({ dia: 20, width, n: 5, spokes: [one(1), one(-1)], hubFace: hubFace - 6, mount, hubR: 76, capR: 31.5, pcd: 114.3, boltR: 15, boltFace: mount + 18 }), bolts: wheelBolts({ pcd: 114.3, face: mount + 27, d: 14 }), cap: centreCap(31, hubFace - 9), face: hubFace - 9 };
  };
  const F = mk(9.5, 45, 92), R = mk(11.5, 58, 108);
  const ell = Array.from({ length: 40 }, (_, k) => [20 * Math.cos((k * TAU) / 40), 14.5 * Math.sin((k * TAU) / 40)]), ellI = ell.map(([a, b]) => [a * 0.87, b * 0.84]);
  const logo = (face) => merge(extrude(ell, 1.4, { holes: [ellI] }), extrude([[0, 12], [10, 10], [0, -1.5], [18, -1.5], [16, -7], [-9, -7], [-11, -4]], 1.4)).apply(M4.mul(M4.t(face, 0, 0), M4.rz(Math.PI / 2), M4.rx(Math.PI / 2)));
  const cutsF = [[-68, -54], [-20, -6], [26, 34]], cutsR = [[-80, -64], [-24, -9], [32, 41]];
  const pat = (cuts, ht) => (ph, x, pi) => { for (const [a, b] of cuts) if (x > a && x < b) return 1; if (x > cuts[2][1] + 22) return ph > 0.05 && ph < 0.3 && x < ht - 1 ? 0.8 : 0; if (x < cuts[0][0] - 4) return ph > 0.45 && ph < 0.72 ? 0.85 : 0; if (x > cuts[1][1] && x < cuts[2][0] && (pi & 1) && ph > 0.4 && ph < 0.52 && x > cuts[1][1] + 12) return 0.5; return 0; };
  const tF = tyre({ sec: 265, ar: 35, dia: 20, rimW: 9.5, cuts: cutsF, pattern: pat(cutsF, 118) }), tR = tyre({ sec: 305, ar: 30, dia: 20, rimW: 11.5, cuts: cutsR, pattern: pat(cutsR, 136) });
  sc.extra.decals = { ...(sc.extra.decals || {}), 'tyre-lfa-f': { ring: true, items: ['BRIDGESTONE', 'POTENZA S001', 'BRIDGESTONE', '265/35ZR20 95Y'] }, 'tyre-lfa-r': { ring: true, items: ['BRIDGESTONE', 'POTENZA S001', 'BRIDGESTONE', '305/30ZR20 99Y'] }, 'cal-lfa': { text: 'LEXUS', font: '600 64px Jost', color: '#e9ebee', w: 420, h: 84, spacing: 14 } };
  const wheelSet = (w, t, rm, sz, ty) => ({ meshes: [[w.g, 'wheel'], [w.bolts, 'zinc'], [w.cap, 'gloss'], [logo(w.face), 'chrome', 1]], tyre: t, ring: sidewallRing(t), ringMat: `decal:${rm}`, facts: { Maker: 'BBS, forged aluminium', Size: sz, Spokes: '10, in five pairs' }, tyreFacts: { Tyre: 'Bridgestone Potenza S001', Size: ty } });
  const discF = { g: brakeDisc({ R: 195, r: 133, t: 34, hatR: 72, mount: 45, holes: { d: 5.5, rows: [[146, 36, 0], [162, 36, 4], [178, 36, 8]] } }), mat: 'discCeramic', mountIn: 45, facts: { Material: 'carbon-ceramic', Size: '390 × 34 mm' } };
  const discR = { g: brakeDisc({ R: 180, r: 125, t: 28, hatR: 72, mount: 58, vanes: 36, holes: { d: 5.5, rows: [[137, 32, 0], [151, 32, 4.5], [165, 32, 9]] } }), mat: 'discCeramic', mountIn: 58, facts: { Material: 'carbon-ceramic', Size: '360 × 28 mm' } };
  const calF = caliper({ R: 195, t: 34, half: 39, rIn: 128, rOut: 226, wide: 72, pistons: [28 / 2 + 5, 32 / 2 + 5, 38 / 2 + 5] }), calR = caliper({ R: 180, t: 28, half: 32, rIn: 122, rOut: 210, wide: 64, pistons: [28 / 2 + 5, 30 / 2 + 5] });
  const plate = (r, wide, arc, h) => { const P = [], U = [], N = [], I = [], n = 16; for (let k = 0; k <= n; k++) for (const j of [0, 1]) { const a = lerp(-arc, arc, k / n), q = r + (j - 0.5) * h; P.push(wide + 1.2, q * Math.cos(a), q * Math.sin(a)); N.push(1, 0, 0); U.push(1 - k / n, j); } for (let k = 0; k < n; k++) { const i = k * 2; I.push(i, i + 1, i + 3, i, i + 3, i + 2); } return { P, N, U, I }; };
  const dec = (r, wide, arc, h) => { const q = plate(r, wide, arc, h); return { geo: { p: q.P, i: q.I, n: q.N }, uv: Float32Array.from(q.U) }; };
  const { Geo } = await import('../lib/geo.mjs'); const mkDec = (...a) => { const d = dec(...a); const g = new Geo(d.geo.p, d.geo.i, d.geo.n); return { geo: g, uv: d.uv, mat: 'decal:cal-lfa' }; };
  const text = {
    wheel: 'Forged by BBS. The spokes run in parallel pairs so every wheel bolt sits at the root of a slot.', tyre: 'Developed with the car; asymmetric tread with stiff outer shoulder blocks.', disc: 'Carbon-ceramic rotor on a floating aluminium hat, drilled for cooling.', knuckle: 'Forged aluminium upright that carries the hub bearing.',
    suspension: 'Forged aluminium links on spherical joints. Splitting the wishbone into two links moves the steering axis close to the tyre centre.', damper: 'KYB monotube damper with a remote reservoir: a metal bellows inside replaces the usual free piston.', arb: 'Hollow bar that resists body roll.', shaft: 'Carries drive from the differential to the wheel through two constant-velocity joints.',
  };
  const common = { arbR: 12.5 };
  for (const [id, c] of Object.entries(C.corners)) {
    if (c.front) addCorner(sc, id, c, C.front, { ...common, wheel: wheelSet(F, tF, 'tyre-lfa-f', '20 × 9.5J', '265/35 ZR20'), disc: discF, caliper: { g: calF, mat: 'caliper', at: 0, facts: { Pistons: '6, in three sizes', Body: 'one-piece aluminium' }, decal: mkDec(186, 74, 0.34, 28) }, text: { ...text, susName: 'Front suspension', caliper: 'One-piece six-piston caliper; the small pistons sit where the disc enters, so the pads wear evenly.' }, coil: { reservoir: true, res: [-90, -30, -150] } });
    else addCorner(sc, id, c, C.rear, { ...common, wheel: wheelSet(R, tR, 'tyre-lfa-r', '20 × 11.5J', '305/30 ZR20'), disc: discR, caliper: { g: calR, mat: 'caliper', at: 180, facts: { Pistons: '4', Body: 'one-piece aluminium' }, decal: mkDec(170, 66, 0.3, 25) }, text: { ...text, susName: 'Rear suspension', caliper: 'Four-piston rear caliper. A second, smaller caliper on the same disc is the electric parking brake.' }, damper: { reservoir: true, res: [-60, -20, -140] }, shaft: { a: [2605, 196, 322], b: [2605, 716, 336], d: 32 } });
  }
  // parking-brake calipers
  for (const s of [1, -1]) sc.part('parking-brake', { name: 'Parking brake calipers', cat: 'chassis', desc: 'Small electric calipers that hold the car when it is parked.', explode: [160, 0, 0, 0.1], priority: 3 }).add(box(2745, 772 * s, 250, 62, 92, 74, 10), 'satinBlack');
  // --- steering rack ahead of the axle
  const rk = sc.part('steering-rack', { name: 'Steering rack', cat: 'chassis', desc: 'Rack and pinion with a constant 14.3 : 1 ratio. The assist motor sits on the column, not here.', explode: [-420, 0, -60, 0.05], facts: { Ratio: '14.3 : 1', 'Lock to lock': '2.35 turns' } });
  rk.node('rack', M4.t(-150, 0, 230)); rk.add(rod([0, -330, 0], [0, 330, 0], 11), 'ground', { node: 'rack' });
  rk.add([rod([-150, -210, 230], [-150, 210, 230], 23, { c: 2 }), rod([-150, -196, 206], [-150, -196, 296], 25, { c: 3 }), box(-150, 150, 214, 60, 34, 40, 5), box(-150, -150, 214, 60, 34, 40, 5)], 'castAlFine');
  for (const s of [1, -1]) rk.add(bellows(0, 112, 22, 11, 7, 5).apply(M4.axisX([-150, 208 * s, 230], [0, s, 0])), 'rubber');
  rk.add(rod([-150, -196, 296], [120, -322, 420], 9), 'steel').add([rod([-140, -201, 300], [-118, -211, 311], 17), rod([104, -315, 412], [128, -326, 424], 17)], 'blackSteel');
  // --- aluminium subframes
  const sub = (id, name, desc, f, b, ex) => sc.part(id, { name, cat: 'chassis', desc, explode: ex, priority: 3 }).add(S.mesh(f, { min: b[0], max: b[1], h: 5, err: 0.4, name: id }), 'castAl');
  const bm = (a, b, w, h, w2, h2) => S.beam(a, b, w, h, 7, [0, 0, 1], w2, h2), both = (a, b, w, h, w2, h2) => [bm(a, b, w, h, w2, h2), bm(mir(a, -1), mir(b, -1), w, h, w2, h2)];
  const holes = (xs, y, z, r) => xs.flatMap((x) => [1, -1].map((q) => S.cyl([x, q * (y - 60), z], [x, q * (y + 60), z], r)));
  sub('subframe-front', 'Front subframe', 'Cast aluminium frame that carries the engine mounts, the rack and all front suspension arms.', S.sub(S.smin(16, ...both([-330, 372, 176], [340, 352, 176], 44, 74), bm([-262, -372, 160], [-262, 372, 160], 74, 40), bm([268, -352, 146], [268, 352, 146], 90, 34), ...both([-166, 388, 190], [-150, 456, 540], 62, 40, 44, 34), ...both([170, 372, 190], [170, 456, 545], 66, 40, 44, 34), ...both([-172, 456, 540], [192, 456, 545], 40, 46), ...both([66, 446, 545], [80, 556, 660], 62, 44, 52, 34), ...both([120, 352, 200], [140, 300, 300], 70, 40, 60, 30)), ...holes([-230, -60, 40, 230], 360, 178, 19), ...[-240, -120, 0, 120, 240].map((y) => S.cyl([-262, y, 100], [-262, y, 220], 20)), ...[-200, 0, 200].map((y) => S.cyl([268, y, 100], [268, y, 220], 26))), [[-380, -620, 100], [400, 620, 710]], [0, 0, -330, 0.05]);
  sub('subframe-rear', 'Rear subframe', 'One large aluminium frame for the transaxle and every rear link.', S.sub(S.smin(16, ...both([2370, 330, 194], [2895, 330, 204], 46, 76), bm([2432, -330, 172], [2432, 330, 172], 80, 38), bm([2856, -330, 208], [2856, 330, 208], 80, 40), ...both([2490, 345, 210], [2500, 442, 520], 70, 40, 48, 34), ...both([2730, 345, 210], [2722, 442, 520], 70, 40, 48, 34), ...both([2415, 442, 515], [2806, 442, 515], 42, 50), ...both([2430, 330, 200], [2412, 212, 446], 62, 38, 54, 30)), ...holes([2500, 2620, 2740, 2820], 330, 198, 19), ...[-200, 0, 200].map((y) => S.cyl([2432, y, 100], [2432, y, 260], 24)), ...[-200, 0, 200].map((y) => S.cyl([2856, y, 140], [2856, y, 280], 24))), [[2320, -510, 120], [2950, 510, 580]], [0, 0, -330, 0.05]);
  void cylX; void poly; void spline; void sweep; void v3;
}
