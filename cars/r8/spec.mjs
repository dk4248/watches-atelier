// Audi R8 V10 performance quattro (4S facelift): numbers shared by the builder and the live kinematics.
// mm, degrees, rpm. Vehicle frame: x rearward from the front axle, y right, z up. Sources and confidence:
// research/audi-r8/powertrain.md. Engine coordinates have y = 0 on the crank; `offsetY` moves it into the car.
export const engine = {
  id: 'r8', code: 'DMWA', name: '5.2 FSI V10', crankZ: 294, offsetY: -60, beta: 45, bore: 84.5, stroke: 92.8, rod: 154, ch: 27.6, deck: 228, pitch: 90, cr: 12.7,
  banks: [{ side: 1, x0: 1977.75, cyl: [1, 2, 3, 4, 5] }, { side: -1, x0: 1996.25, cyl: [6, 7, 8, 9, 10] }],
  order: [1, 6, 5, 10, 2, 7, 3, 8, 4, 9],
  fire: { 1: 0, 6: 90, 5: 144, 10: 234, 2: 288, 7: 378, 3: 432, 8: 522, 4: 576, 9: 666 },
  rodW: 18.4, pinD: 20, pinL: 20, dome: 3.5, skirt: 20, pocket: 7, crownT: 15,
  crank: { main: 65, pin: 54, mainW: 18.5, pinHalf: 19.2, cwR: 87.3, cwA: 70, front: 1884, rear: 2448, snout: 24, flange: 47 },
  cam: { dir: 1, front: -42, rear: 88 },
  valve: { // follower: roller finger on a hydraulic post; lean = how far the cam sits off the roller's axis line
    in: { d: 33.85, stem: 5.98, len: 103.9, w: -19.5, u: 234, tilt: 21.4, dx: 18, lift: 12, dur: 230, cl: 105, base: 17, springW: 3.4, springR: 10.5, follower: { type: 'roller', D: 35, hp: -2, q: 12, hr: 8.3, r: 8.75, w: 9, lean: 6.2 } },
    ex: { d: 28, stem: 5.96, len: 101.8, w: 17, u: 233, tilt: 22.5, dx: 15.5, lift: 12, dur: 220, cl: 106, base: 17, springW: 3.4, springR: 10.5, follower: { type: 'roller', D: 35, hp: -2, q: 12, hr: 8.5, r: 8.75, w: 9, lean: 5.7 } },
  },
  vvt: { in: 42, ex: 42 },
  timing: { pitch: 9.525, xA: 2421, xB: 2436, crankA: 25, big: 40, small: 24, cam: 30, idlerR: [124.1, 177.3], idlerL: [-123.8, 141.5], camIn: [223.2, 297.6], camEx: [295.1, 220.8], pump: [-142, -80], defl: [11, 125], zD: 24, links: { A: 108, L: 78, R: 74 } },
  idle: 800, redline: 8500, limiter: 8700, revUp: 11000,
  torque: [[1000, 430], [2000, 437], [3000, 450], [3500, 473], [4000, 497], [4500, 508], [5000, 520], [5500, 537], [6000, 563], [6500, 579], [6600, 580], [7000, 574], [7500, 563], [8000, 544], [8250, 527], [8500, 509], [8700, 494]],
  belt: { x: 1896, wheels: [{ id: 'crank', c: [0, 0], r: 97.5 }, { id: 'tensioner', c: [194, -67], r: 37.5, out: true }, { id: 'alternator', c: [281, -33], r: 32.5 }, { id: 'idler-r', c: [156, 33], r: 35, out: true }] },
};

// 0BZ / DL800 seven-speed dual clutch, EU gear set. Tooth counts are the integer solution of Audi's published
// ratios. Centres [y, z] relative to the crank axis (which is the input axis), stations relative to x0.
const Z = { 1: [15, 47], 2: [17, 44], 3: [25, 47], 4: [43, 49], 5: [49, 44], 6: [43, 38], 7: [49, 32], R: [17, 45] }, ON = { 1: 1, 2: 2, 3: 2, 4: 1, 5: 1, 6: 2, 7: 2, R: 1 }, FP = { 1: 33, 2: 41 }, WH = 61;
export const driveline = {
  type: 'dct', name: '7-speed dual clutch', x0: 2448, y0: -60, z0: 294, shafts: { in: [0, 0], o1: [58.6, 80.5], o2: [74.2, -45.3], pin: [184.5, 44.3], pto: [105.5, -98.6] },
  teeth: Z, on: ON, fp: FP, wheel: WH, bevel: [17, 41], pto: [23, 28], frontBevel: [13, 36],
  sleeves: { 51: { on: 1, x: 464, gears: { 5: -1, 1: 1 } }, 26: { on: 2, x: 304, gears: { 2: -1, 6: 1 } }, 37: { on: 2, x: 494, gears: { 3: -1, 7: 1 } }, R4: { on: 1, x: 299.5, gears: { R: -1, 4: 1 } } },
  primary: 1, final: 41 / 17, finalZ: [17, 41], ratios: Object.fromEntries(Object.entries(Z).map(([g, [a, b]]) => [g, (b / a) * (WH / FP[ON[g]])])), rolling: 2.0805,
  shiftTime: 0.12, shiftShow: 2.6, vmax: 331, mass: 1690, cd: 0.36, area: 2.01, shiftUp: 8450, launch: 4500, gripA: 10.36, eff: 0.84,
  kinds: (spin, D, smooth) => { // every wheel turns at its true ratio; the idle clutch already carries the next gear
    const st = { p: null, in1: 0, in2: 0, s: { 51: 0, 26: 0, 37: 0, R4: 0 }, pre: 0, t: 0 }, key = (g) => (g < 0 ? 'R' : String(g)), odd = (g) => g > 0 && g % 2 === 1; void smooth;
    return { dct(s) {
      const P = s.output, o1 = (-P * D.wheel) / D.fp[1], o2 = (-P * D.wheel) / D.fp[2], O = { 1: o1, 2: o2 }, dP = st.p === null ? 0 : P - st.p; st.p = P; const dt = Math.min(0.1, Math.max(0, s.t - st.t)); st.t = s.t;
      const g = s.shift ? (s.shift < 0.5 ? s.shiftFrom : s.shiftTo) : s.gear; let pre = s.shift ? (s.shift < 0.5 ? s.shiftTo : s.shiftFrom) : g > 0 ? (s.a < -1.5 && g > 1 ? g - 1 : Math.min(7, g + 1)) : 0; if (g === 7) pre = 6;
      for (const q of [g, pre]) { if (!q) continue; const [za, zb] = D.teeth[key(q)], d = ((dP * D.wheel) / D.fp[D.on[key(q)]]) * (zb / za); if (odd(q)) st.in1 += d; else st.in2 += q < 0 ? -d : d; }
      if (s.slowSpin !== false && !g) { st.in1 += 0; }
      for (const [k, q] of Object.entries(D.sleeves)) { let want = 0; for (const [n, side] of Object.entries(q.gears)) if (key(g) === n || (pre && key(pre) === n)) want = side * 9; st.s[k] += Math.max(-dt * 60, Math.min(dt * 60, want - st.s[k])); spin(`dct:s${k}`, O[q.on], st.s[k]); spin(`dct:f${k}`, 0, st.s[k]); }
      spin('dct:drum', s.crank); spin('dct:in1', st.in1); spin('dct:in2', st.in2); spin('dct:o1', o1); spin('dct:o2', o2); spin('dct:pin', P);
      for (const [n, [za, zb]] of Object.entries(D.teeth)) { const i = n !== 'R' && n % 2 === 1 ? st.in1 : st.in2; spin(`dct:w${n}`, n === 'R' ? (i * za) / zb : (-i * za) / zb); }
      const pto = (-o2 * D.pto[0]) / D.pto[1]; spin('dct:pto', pto); spin('front:prop', pto); spin('front:pinion', (s.wheel * D.frontBevel[1]) / D.frontBevel[0]); spin('front:crown', -s.wheel);
      const c = -s.wheel; spin('diff:cage', c); spin('diff:l', c); spin('diff:r', c);
    } };
  },
};

export const chassis = {
  wheelbase: 2650, trackF: 1645, trackR: 1599, steerRatio: 15.7, lockInner: 34,
  corners: { fr: { at: [0, 817, 316], front: true, side: 1 }, fl: { at: [0, -817, 316], front: true, side: -1 }, rr: { at: [2650, 797, 329], front: false, side: 1 }, rl: { at: [2650, -797, 329], front: false, side: -1 } },
  front: {
    kingpin: { top: [17, 715, 455], bottom: [0, 745, 190] },
    aarm: { p1: [-108, 498, 411], p2: [110, 500, 412], b: [17, 715, 455] }, larm: { p1: [-260, 361, 167], p2: [70, 363, 160], b: [0, 745, 190] },
    links: { tie: { a: [-126, 390, 262], b: [-150, 771, 275], rack: true } },
    coil: { on: 'hub', low: [-15, 645, 225], top: [40, 562, 690] },
    arb: { drop: [[8, 522, 190], [8, 522, 300]], bar: [[8, 522, 300], [-60, 500, 322], [-150, 440, 350], [-170, 400, 353], [-170, 0, 353]] },
  },
  rear: {
    kingpin: { top: [2656, 711, 484], bottom: [2650, 720, 190] },
    aarm: { p1: [2520, 515, 462], p2: [2889, 512, 415], b: [2656, 711, 484] }, larm: { p1: [2430, 399, 230], p2: [2872, 397, 164], b: [2650, 720, 190] },
    links: { toe: { a: [2798, 392, 250], b: [2870, 700, 250] } },
    coil: { on: 'hub', low: [2612, 620, 420], top: [2673, 499, 761] },
    arb: { drop: [[2773, 581, 300], [2773, 581, 545]], bar: [[2773, 581, 545], [2900, 581, 556], [2974, 540, 560], [2974, 468, 560], [2974, 0, 560]] },
  },
};
