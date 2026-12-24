// McLaren F1 (1993-1998): numbers shared by the builder and the live kinematics. mm, degrees, rpm.
// Frame: x rearward from the front axle, y right, z up. Sources and grades: research/mclaren-f1/*.md
// Published: bore, stroke, vee, compression, power, torque, ratios, final drive, sizes, tracks, wheelbase.
// Measured: gearbox shaft layout (McLaren patent GB 2270661 A). Derived: bevel ratio (from the published mph per 1000 rpm).
// Estimated: rod, deck, valve sizes and timing, chain teeth, gear tooth counts, pick-up points.
export const engine = {
  id: 'f1', code: 'BMW S70/2', name: '6.1-litre V12', crankZ: 245, beta: 30, bore: 86, stroke: 87, rod: 142, ch: 31.6, deck: 217.6, pitch: 91, cr: 11,
  banks: [{ side: 1, x0: 1975, cyl: [1, 2, 3, 4, 5, 6] }, { side: -1, x0: 1995, cyl: [7, 8, 9, 10, 11, 12] }],
  order: [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10], fire: { 1: 0, 7: 60, 5: 120, 11: 180, 3: 240, 9: 300, 6: 360, 12: 420, 2: 480, 8: 540, 4: 600, 10: 660 },
  rodW: 19.4, pinD: 21, pinL: 26, dome: 2.5, skirt: 19, crownT: 7,
  crank: { main: 60, pin: 48, mainW: 22, pinHalf: 20.2, cwR: 74, cwA: 62, front: 1828, rear: 2524, snout: 15, flange: 46 },
  cam: { dir: 1, frontAbs: 1926, rear: 34 },
  valve: {
    in: { d: 35, stem: 6, len: 102, w: -18.4, u: 223, tilt: 19, dx: 18.2, lift: 11.2, dur: 264, cl: 110, base: 18, springW: 3.6, springR: 10.6, follower: { type: 'bucket', D: 0, hp: 0, R: 16, H: 25, dia: 32, len: 25, hb: 3.4, hr: 3.4, r: 0, lobeW: 14 } },
    ex: { d: 30.5, stem: 6, len: 101, w: 19, u: 222.5, tilt: 20, dx: 18.2, lift: 10.8, dur: 260, cl: 108, base: 18, springW: 3.6, springR: 10.6, follower: { type: 'bucket', D: 0, hp: 0, R: 16, H: 25, dia: 32, len: 25, hb: 3.4, hr: 3.4, r: 0, lobeW: 14 } },
  },
  vvt: { in: 42, ex: 0 }, timing: { pitch: 8, crank: 18, cam: 36, link: 26, pump: 24, xR: 1908, xL: 1897, xP: 1886, pumpAt: [-100, -92] },
  idle: 850, redline: 7500, limiter: 7700, revUp: 11000,
  torque: [[850, 300], [1500, 390], [2000, 440], [3000, 525], [4000, 600], [4800, 632], [5600, 651], [6400, 638], [7000, 612], [7400, 594], [7500, 587], [7700, 560], [8000, 470]],
  belt: { x: 1848, wheels: [{ id: 'crank', c: [0, 0], r: 58 }, { id: 'alternator', c: [190, -14], r: 29 }, { id: 'pump-r', c: [126, 122], r: 37 }, { id: 'tensioner', c: [0, 128], r: 30, out: true }, { id: 'pump-l', c: [-126, 122], r: 37 }, { id: 'compressor', c: [-182, -8], r: 52 }] },
};

// Transverse manual gearbox. Clutch output shaft (x) → spiral bevels → lower lay shaft (y) → upper shaft (y)
// → final drive gear, which reaches forward beside the clutch → limited-slip differential.
export const driveline = {
  type: 'transverse-manual', manual: true, name: '6-speed manual', clutchX: 2524, diff: [2718, 0, 345], lay: [2927, 245], out: [2927, 357], bevel: [17, 21], finalY: 190, finalW: 27,
  gears: [ // za on the lay shaft / zb on the upper shaft; y = left edge, loose = shaft carrying the free gear, side = side of the hub it faces
    { n: 'R', za: 13, zb: 39, y: -188, w: 16, loose: 'out', hub: 'R', side: -1, idler: 17 },
    { n: '1', za: 13, zb: 42, y: -141, w: 21, loose: 'out', hub: '12', side: -1 }, { n: '2', za: 16, zb: 35, y: -91, w: 19, loose: 'out', hub: '12', side: 1 },
    { n: '4', za: 23, zb: 32, y: 58, w: 17, loose: 'in', hub: '34', side: -1 }, { n: '3', za: 21, zb: 36, y: 106, w: 18, loose: 'in', hub: '34', side: 1 },
    { n: '5', za: 25, zb: 29, y: 125, w: 16, loose: 'in', hub: '56', side: -1 }, { n: '6', za: 29, zb: 27, y: 172, w: 15, loose: 'in', hub: '56', side: 1 },
  ],
  hubs: { R: { y: -158, on: 'out', w: 18 }, 12: { y: -105.5, on: 'out', w: 18 }, 34: { y: 90.5, on: 'in', w: 18 }, 56: { y: 156.5, on: 'in', w: 18 } },
  ratios: { 1: 42 / 13, 2: 35 / 16, 3: 36 / 21, 4: 32 / 23, 5: 29 / 25, 6: 27 / 29, R: 3 }, primary: 21 / 17, final: 64 / 27, finalZ: [27, 64], rolling: 2.19,
  shiftTime: 0.25, shiftShow: 1.6, vmax: 386, mass: 1215, cd: 0.32, area: 1.79, shiftUp: 7450, gripA: 8.45, eff: 0.88, launch: 3500, clutchTorque: 2000, inertia: 0.2,
  kinds: (spin, D, smooth) => ({
    'transverse-manual'(s) { // local X of the cross shafts points to the car's right
      const lay = (-s.input * D.bevel[0]) / D.bevel[1], out = s.output, open = 1 - s.clutch;
      spin('clutch:cover', s.crank); spin('clutch:shaft', s.input); for (let k = 0; k < 3; k++) spin(`clutch:disc${k}`, s.input, open * (0.5 + k * 0.9)); for (let k = 0; k < 3; k++) spin(`clutch:plate${k}`, s.crank, open * (0.95 + k * 0.9)); spin('clutch:fingers', s.crank); spin('clutch:release', 0, -open * 6);
      spin('gb:lay', lay); spin('gb:out', out);
      for (const g of D.gears) { const r = g.za / g.zb; if (g.idler) { spin('gb:idler', (-lay * g.za) / g.idler); spin(`gb:g${g.n}`, lay * r); } else if (g.loose === 'out') spin(`gb:g${g.n}`, -lay * r); else spin(`gb:g${g.n}`, -out / r); }
      const eng = (g, k) => { const q = D.gears.find((a) => a.n === (g < 0 ? 'R' : String(g))); return q && q.hub === k ? q.side : 0; }, t = s.shift || 0;
      for (const [k, h] of Object.entries(D.hubs)) { const a = eng(t ? s.shiftFrom : s.gear, k), b = eng(t ? s.shiftTo : s.gear, k), dx = 7.5 * (t ? a * (1 - smooth((t - 0.25) / 0.2)) + b * smooth((t - 0.5) / 0.25) : b); spin(`gb:s${k}`, h.on === 'in' ? lay : out, dx); spin(`gb:f${k}`, 0, dx); }
      const o = (-out * D.finalZ[0]) / D.finalZ[1], d = s.diff || 0; spin('diff:cage', o); spin('diff:l', o - d); spin('diff:r', o + d);
      spin('gb:oil', (-s.input * 17) / 23);
    },
  }),
};
export const chassis = {
  wheelbase: 2718, trackF: 1568, trackR: 1472, steerRatio: 14, lockInner: 32,
  corners: { fr: { at: [0, 784, 321], front: true, side: 1 }, fl: { at: [0, -784, 321], front: true, side: -1 }, rr: { at: [2718, 736, 356], front: false, side: 1 }, rl: { at: [2718, -736, 356], front: false, side: -1 } },
  front: {
    kingpin: { top: [14, 672, 452], bottom: [-4, 700, 188] },
    aarm: { p1: [-120, 420, 432], p2: [135, 420, 430], b: [14, 672, 452] }, larm: { p1: [-165, 338, 196], p2: [150, 338, 190], b: [-4, 700, 188] },
    links: { tie: { a: [-128, 372, 236], b: [-122, 694, 248], rack: true } },
    coil: { on: 'hub', low: [6, 592, 236], top: [40, 470, 618] },
    arb: { drop: [[62, 560, 200], [62, 560, 306]], bar: [[62, 560, 306], [120, 545, 318], [196, 500, 330], [214, 430, 332], [214, 0, 332]] },
  },
  rear: {
    kingpin: { top: [2722, 624, 512], bottom: [2716, 640, 200] },
    aarm: { p1: [2580, 404, 482], p2: [2880, 404, 468], b: [2722, 624, 512] }, larm: { p1: [2540, 350, 214], p2: [2900, 350, 206], b: [2716, 640, 200] },
    links: { toe: { a: [2902, 372, 300], b: [2868, 632, 308] } },
    coil: { on: 'hub', low: [2660, 566, 330], top: [2640, 440, 720] },
  },
};
