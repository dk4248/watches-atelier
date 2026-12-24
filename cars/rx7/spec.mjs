// Mazda RX-7 Spirit R Type A (GF-FD3S, 2002): numbers shared by the builder and the live motion. mm, degrees, rpm.
// Frame: x rearward from the front axle, y right, z up. Sources and which numbers are official, measured or
// estimated: research/mazda-rx7/*.md.
export const engine = {
  id: 'rx7', code: '13B-REW', name: '1.3 twin-rotor, sequential twin turbo', crankZ: 365,
  // Trochoid: eccentricity 15, generating radius 102 moved out by 3 (= 105), chamber 80 wide. 654 cc each.
  rotary: { R: 102, a: 3, e: 15, b: 80, tip: 2, clear: 0.5, cr: 9, w: 79.85, recess: 9.4, zr: 51, zs: 34,
    rotors: [{ x: 205, phase: 0 }, { x: 335, phase: 180 }],
    // shaft degrees after combustion top centre: intake opens 45° / 32° after exhaust top centre, both shut 50°
    // after bottom centre; exhaust opens 75° before bottom centre and shuts 48° after top centre
    ports: { io1: 585, ic1: 860, io2: 572, ic2: 860, eo: 195, ec: 588 }, oilSeal: 62,
    seal: { w: 2, h: 8.5, corner: 11, cornerH: 7, side: 0.7, sideH: 3 } },
  plugs: [{ id: 'L', t: 17.5, adv: 0 }, { id: 'T', t: -21, adv: -15 }], // place on the wall (deg from the waist), leading below, trailing above
  iron: { front: [120, 165], mid: [245, 295], rear: [375, 430] }, main: 43, journal: 74,
  order: [1, 2], fire: { 1: 0, 2: 180 }, // each rotor fires once in every turn of the shaft
  vGeo: 46000, // mm³ between flank and wall at top centre without the recess
  oilPump: { x: 84, pitch: 8, z: [27, 27], c: [34, -86] },
  // one ribbed belt runs over crank, air pump and alternator and bends back under the water pump; a second one drives steering pump and air conditioning
  belt: { x: 26, wheels: [{ id: 'crank', c: [0, 0], r: 74 }, { id: 'air', c: [172, 158], r: 44 }, { id: 'pump', c: [34, 168], r: 60.7, out: true }, { id: 'alternator', c: [-66, 252], r: 32 }] },
  belt2: { x: 0, wheels: [{ id: 'crank2', c: [0, 0], r: 72 }, { id: 'steering', c: [-196, 112], r: 58 }, { id: 'compressor', c: [-206, -40], r: 58 }] },
  turbos: { A: { x: 172, s: -1 }, B: { x: 392, s: 1 }, y: 262, z: 350 }, // s = side of the compressor
  turbo: 'sequential', seq: { full: 1900, pre: 2500, join: 4500, leave: 3900 }, idle: 720, redline: 8000, limiter: 8200, revUp: 12000, friction: 0.12,
  torque: [[720, 110], [1500, 185], [2000, 238], [2500, 266], [3000, 280], [3500, 284], [4000, 282], [4500, 276], [5000, 314], [5500, 313], [6000, 309], [6500, 303], [7000, 284], [7500, 258], [8000, 226], [8200, 208]],
};

const T = { // teeth: [counter gear, main-shaft gear]; with the 24:38 constant pair these give every published ratio to three decimals
  constant: [24, 38], 1: [15, 33], 2: [22, 28], 3: [33, 29], 5: [54, 26], R: [13, 27],
};
const X0 = 430;
export const driveline = {
  type: 'manual5', manual: true, name: '5-speed manual', x0: X0, z: 365, c: 80, teeth: T, flange: X0 - 8,
  // positions along the shaft, scaled from the workshop manual's section drawing
  at: { constant: X0 + 184, s34: X0 + 217, 3: X0 + 250, 2: X0 + 279, s12: X0 + 312, 1: X0 + 344, wall: X0 + 368, R: X0 + 390, s5: X0 + 418, 5: X0 + 449, rear: X0 + 476, tail: X0 + 811, lever: X0 + 819, end: X0 + 867 },
  idler: 23, prop: [1336, 2196], diff: [2425, 0, 326], pinZ: 296, primary: 1, final: 4.3, finalZ: [10, 43],
  ratios: { 1: 3.483, 2: 2.015, 3: 1.391, 4: 1, 5: 0.762, R: 3.288 }, rolling: 1.945,
  shiftTime: 0.3, shiftShow: 2.4, vmax: 250, mass: 1270 + 75, cd: 0.33, area: 1.79, shiftUp: 7900, inertia: 0.2, gripA: 6.57, eff: 0.9, clutchTorque: 600, launch: 4200,
  // clutch, constant-mesh counter shaft, gears running free on the main shaft until a sleeve locks one
  kinds: (spin, D, smooth) => ({
    manual5(s) {
      const inp = s.input, ctr = (-inp * T.constant[0]) / T.constant[1], out = s.output, sl = {};
      spin('clutch:cover', s.crank); spin('clutch:disc', inp); spin('gb:in', inp); spin('gb:ctr', ctr); spin('gb:out', out); spin('prop', out);
      const rel = (1 - s.clutch) * 8; spin('clutch:release', s.crank, rel); spin('clutch:press', s.crank, (1 - s.clutch) * 1.8); spin('clutch:lever', -(1 - s.clutch) * 7);
      for (const g of ['1', '2', '3', '5']) spin(`gb:g${g}`, (-ctr * T[g][0]) / T[g][1]);
      spin('gb:idler', (-ctr * T.R[0]) / D.idler); spin('gb:gR', (ctr * T.R[0]) / T.R[1]);
      const side = (g, h) => ({ s34: { 3: 1, 4: -1 }, s12: { 1: 1, 2: -1 }, s5: { 5: 1, '-1': -1 } }[h][g] || 0), a = s.shift ? s.shiftFrom : s.gear, b = s.shift ? s.shiftTo : s.gear, t = s.shift || 0;
      let gate = 0, throwX = 0; for (const h of ['s34', 's12', 's5']) { const x = t ? side(a, h) * (1 - smooth((t - 0.22) / 0.2)) + side(b, h) * smooth((t - 0.52) / 0.2) : side(b, h); sl[h] = 9 * x; spin(`gb:${h}`, out, sl[h]); spin(`gb:f:${h}`, 0, sl[h]); throwX += x; if (x) gate = { s12: -1, s34: 0, s5: 1 }[h]; }
      spin('gb:lever', throwX * 9); spin('gb:rail', gate * 7);
      const c = (-out * D.finalZ[0]) / D.finalZ[1], d = s.diff || 0; spin('diff:cage', c); spin('diff:l', c - d); spin('diff:r', c + d);
    },
  }),
};

export const chassis = {
  wheelbase: 2425, trackF: 1460, trackR: 1460, steerRatio: 15, lockInner: 36,
  corners: { fr: { at: [0, 730, 321], front: true, side: 1 }, fl: { at: [0, -730, 321], front: true, side: -1 }, rr: { at: [2425, 730, 318], front: false, side: 1 }, rl: { at: [2425, -730, 318], front: false, side: -1 } },
  // king pin from the manual's 13°55' inclination and 6°05' caster
  front: { kingpin: { top: [23, 589, 535], bottom: [-14, 674, 190] }, aarm: { p1: [-92, 432, 548], p2: [165, 432, 536], b: [23, 589, 535] }, larm: { p1: [6, 326, 205], p2: [312, 340, 200], b: [-14, 674, 190] },
    links: { tie: { a: [-142, 330, 232], b: [-150, 652, 240], rack: true } }, coil: { on: 'hub', low: [2, 566, 222], top: [30, 465, 698] }, arb: { drop: [[-40, 560, 205], [-60, 566, 300]], bar: [[-60, 566, 300], [-150, 560, 300], [-262, 540, 262], [-290, 460, 240], [-290, 0, 240]] } },
  rear: { kingpin: { top: [2425, 606, 520], bottom: [2440, 666, 190] }, aarm: { p1: [2330, 400, 486], p2: [2520, 400, 494], b: [2425, 606, 520] },
    links: { lower: { a: [2468, 300, 212], b: [2448, 664, 190], pad: 0.8 }, trailing: { a: [2030, 520, 232], b: [2396, 652, 208] }, toe: { a: [2312, 320, 238], b: [2318, 654, 236] } },
    coil: { on: 'hub', low: [2440, 540, 236], top: [2396, 461, 852] }, arb: { drop: [[2500, 560, 215], [2530, 552, 330]], bar: [[2530, 552, 330], [2600, 540, 350], [2650, 480, 360], [2650, 0, 360]] } },
};

// Pop-up lamps: up while the car drives, down at rest. The motor needs about a second for its half turn.
let lampT = 0;
export function move(spin, s, dt) { lampT = Math.min(1, Math.max(0, lampT + (s.v > 1.5 ? dt : -dt) / 0.9)); spin('popup', 17 * (1 - Math.cos(lampT * Math.PI))); }
