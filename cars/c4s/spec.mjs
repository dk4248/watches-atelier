// Porsche 911 Carrera 4S (992.1): numbers shared by the builder and the live kinematics. mm, degrees, rpm.
// Vehicle frame: x rearward from the front axle, y right, z up. The engine hangs behind the rear axle with its
// pulley and chain end facing the tail; seen from there it turns clockwise, which is minus about x (`rev`).
// Sources and confidence of every number: research/porsche-911-c4s/powertrain.md.
export const engine = {
  id: 'c4s', code: '9A2 Evo', name: '3.0 twin-turbo flat six', crankZ: 400, beta: 90, boxer: true, rev: -1, bore: 91, stroke: 76.4, rod: 140, ch: 31, deck: 210, pitch: 118, pinPitch: 59, cr: 10.2, boost: 1.9,
  banks: [{ side: 1, x0: 2669.5, cyl: [6, 5, 4] }, { side: -1, x0: 2728.5, cyl: [3, 2, 1] }], // x0 = cylinder nearest the gearbox
  order: [1, 6, 2, 4, 3, 5], fire: { 1: 0, 6: 120, 2: 240, 4: 360, 3: 480, 5: 600 },
  rodW: 20.6, pinD: 21, pinL: 24, dome: 1.5, skirt: 20, pocket: 5, crownT: 14,
  crank: { main: 62, pin: 52, mainW: 21, pinHalf: 10.9, cwR: 72, cwA: 46, front: 2602, rear: 3104, snout: 19, flange: 47, flip: true },
  cam: { dir: -1, front: -52, rearAbs: 3066 },
  valve: { // bucket tappets; intake with two lifts (VarioCam Plus): 2.0 / 4.5 mm at part load, full lift under load
    in: { d: 36, stem: 6, len: 104, w: -20, u: 216.5, tilt: 16, dx: 19, lift: 11, dur: 248, cl: 112, base: 20.5, springW: 3.6, springR: 11.2, springSeat: 48, low: { lift: [2.0, 4.5], dur: 160 }, follower: { type: 'bucket', D: 0, hp: 0, hb: 12, dia: 33, len: 25, inner: 10.5, midW: 9, sideW: 7 } },
    ex: { d: 31.5, stem: 6, len: 102, w: 18.5, u: 215.8, tilt: 16.5, dx: 17.5, lift: 10.6, dur: 240, cl: 114, base: 20.5, springW: 3.6, springR: 11.2, springSeat: 47, follower: { type: 'bucket', D: 0, hp: 0, hb: 10, dia: 31, len: 24, lobeW: 14 } },
  },
  vvt: { in: 40, ex: 30 }, timing: { pitch: 8, crank: 20, cam: 40, xR: 3026, xL: 3039, xP: 3013, pumpZ: [17, 25], pump: [56.67980734945455, -109.45066246791222] }, turbo: true, idle: 720, redline: 7300, limiter: 7500, revUp: 11000,
  torque: [[720, 190], [1200, 300], [1700, 430], [2300, 530], [5000, 530], [5500, 521], [6000, 507], [6500, 486], [7000, 446], [7500, 400]],
  belt: { x: 3092, wheels: [{ id: 'crank', c: [0, 0], r: 82 }, { id: 'compressor', c: [-62, 196], r: 70 }, { id: 'alternator', c: [-226, 182], r: 29 }, { id: 'tensioner', c: [-226, 48], r: 31, out: true }, { id: 'pump', c: [-141, -46], r: 54 }] },
};

// ZF 8DT eight-speed Porsche PDK. Tooth counts are the integer solution of the published ratios (within 0.3 %);
// every gear is (wheel / pinion) x the constant pair into the bevel pinion shaft. Centres [y, z] from the input axis.
const Z = { 1: [14, 46], 2: [23, 49], 3: [36, 52], 4: [41, 43], 5: [34, 37], 6: [45, 39], 7: [50, 35], 8: [48, 27], R: [19, 51] }, ON = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 2, 8: 2, R: 1 }, FP = { 1: 35, 2: 48 }, WH = 48;
export const driveline = {
  type: 'pdk', name: '8-speed PDK', x0: 2602, y0: 0, z0: 400, shafts: { in: [0, 0], o1: [2.26, -91.97], o2: [61.98, 62.47], pin: [98, -52] }, finalM: 2.5,
  teeth: Z, on: ON, fp: FP, wheel: WH, bevel: [13, 44], pto: [34, 32], frontBevel: [12, 40], prop: [44, -98],
  x: { 8: 2424, 4: 2402, 6: 2364, 2: 2340, wheel: 2290, 7: 2250, 3: 2226, 5: 2186, 1: 2162, R: 2098 }, axle: [2450, 350],
  sleeves: { 24: { on: 1, x: 2371, gears: { 2: -1, 4: 1 } }, 68: { on: 2, x: 2394, gears: { 6: -1, 8: 1 } }, 13: { on: 1, x: 2194, gears: { 1: -1, 3: 1 } }, 57: { on: 2, x: 2218, gears: { 5: -1, 7: 1 } }, R: { on: 1, x: 2130, gears: { R: -1 } } },
  published: { 1: 4.89, 2: 3.17, 3: 2.15, 4: 1.56, 5: 1.18, 6: 0.94, 7: 0.76, 8: 0.61, R: 3.99 },
  primary: 1, final: 44 / 13, finalZ: [13, 44], ratios: Object.fromEntries(Object.entries(Z).map(([g, [a, b]]) => [g, (b / a) * (WH / FP[ON[g]])])), rolling: 2.17, frontSpeed: 716.4 / 679.5,
  shiftTime: 0.1, shiftShow: 2.6, vmax: 306, mass: 1640, cd: 0.29, area: 2.07, shiftUp: 7350, launch: 5000, gripA: 9.5, eff: 0.84,
  kinds: (spin, D) => { // every wheel turns at its true ratio; the idle clutch already carries the next gear
    const st = { p: null, in1: 0, in2: 0, s: { 24: 0, 68: 0, 13: 0, 57: 0, R: 0 }, t: 0 }, key = (g) => (g < 0 ? 'R' : String(g)), odd = (g) => g < 0 || g % 2 === 1;
    return { pdk(s) {
      const P = -s.output, o1 = (-P * D.wheel) / D.fp[1], o2 = (-P * D.wheel) / D.fp[2], O = { 1: o1, 2: o2 }, dP = st.p === null ? 0 : P - st.p; st.p = P; const dt = Math.min(0.1, Math.max(0, s.t - st.t)); st.t = s.t;
      const g = s.shift ? (s.shift < 0.5 ? s.shiftFrom : s.shiftTo) : s.gear; let pre = s.shift ? (s.shift < 0.5 ? s.shiftTo : s.shiftFrom) : g > 0 ? (s.a < -1.5 && g > 1 ? g - 1 : g + 1) : 0; if (pre > 8) pre = 7;
      for (const q of [g, pre]) { if (!q) continue; const [za, zb] = D.teeth[key(q)], d = ((dP * D.wheel) / D.fp[D.on[key(q)]]) * (zb / za); if (odd(q)) st.in1 += q < 0 ? -d : d; else st.in2 += d; }
      for (const [k, q] of Object.entries(D.sleeves)) { let want = 0; for (const [n, side] of Object.entries(q.gears)) if (key(g) === n || (pre && key(pre) === n)) want = side * 9; st.s[k] += Math.max(-dt * 60, Math.min(dt * 60, want - st.s[k])); spin(`pdk:s${k}`, O[q.on], st.s[k]); spin(`pdk:f${k}`, 0, st.s[k]); }
      spin('pdk:drum', -s.crank); spin('pdk:in1', st.in1); spin('pdk:in2', st.in2); spin('pdk:o1', o1); spin('pdk:o2', o2); spin('pdk:pin', P);
      for (const [n, [za, zb]] of Object.entries(D.teeth)) { const i = n === 'R' || n % 2 === 1 ? st.in1 : st.in2; spin(`pdk:w${n}`, n === 'R' ? (i * za) / zb : (-i * za) / zb); }
      spin('pdk:idler', (-st.in1 * D.teeth.R[0]) / 24);
      const pto = (-P * D.pto[0]) / D.pto[1], wf = s.wheel * D.frontSpeed; spin('front:prop', pto); spin('front:pinion', (wf * D.frontBevel[1]) / D.frontBevel[0]); spin('front:crown', -wf);
      const c = -s.wheel; spin('diff:cage', c); spin('diff:l', c); spin('diff:r', c);
    } };
  },
};

export const chassis = {
  wheelbase: 2450, trackF: 1589, trackR: 1557, steerRatio: 15, lockInner: 36, frontSpeed: 716.4 / 679.5,
  corners: { fr: { at: [0, 794.5, 330], front: true, side: 1 }, fl: { at: [0, -794.5, 330], front: true, side: -1 }, rr: { at: [2450, 778.5, 348], front: false, side: 1 }, rl: { at: [2450, -778.5, 348], front: false, side: -1 } },
  front: { // strut (McPherson): lower track link and diagonal arm, damper bolted to the wheel carrier
    kingpin: { top: [48, 578, 838], bottom: [-12, 742, 214] },
    links: { track: { a: [8, 392, 214], b: [-6, 736, 212], style: 'arm' }, diagonal: { a: [372, 402, 214], b: [16, 714, 206], style: 'arm' }, tie: { a: [-128, 372, 262], b: [-136, 742, 282], rack: true } },
    coil: { on: 'hub', low: [2, 640, 330], top: [48, 578, 838] },
    arb: { drop: [[-52, 596, 320], [-60, 604, 470]], bar: [[-52, 596, 320], [-120, 575, 300], [-190, 480, 300], [-200, 400, 306], [-200, 0, 306]] },
  },
  rear: { // five links on a light-alloy subframe
    kingpin: { top: [2452, 676, 520], bottom: [2448, 716, 210] },
    links: { camber: { a: [2468, 402, 500], b: [2456, 680, 520] }, lead: { a: [2262, 452, 476], b: [2416, 672, 506] }, track: { a: [2470, 330, 222], b: [2456, 706, 212], style: 'arm' }, thrust: { a: [2110, 520, 236], b: [2414, 694, 222] }, toe: { a: [2604, 372, 262], b: [2588, 700, 276] } },
    coil: { on: 'hub', low: [2490, 622, 270], top: [2506, 512, 800] },
    arb: { drop: [[2560, 588, 300], [2566, 588, 470]], bar: [[2566, 588, 470], [2620, 560, 478], [2640, 470, 482], [2640, 0, 482]] },
  },
};
