// Lexus LFA: every number shared by the model builder and the live kinematics. mm, degrees, rpm.
// Frame: x rearward from the front axle, y to the car's right, z up. Tags as in research/lexus-lfa.
export const chassis = {
  wheelbase: 2605, trackF: 1580, trackR: 1570, axleZ: 336, tyreR: 346.8, rolling: 2.145, steerRatio: 14.3, lockInner: 33.5,
  corners: {
    fr: { at: [0, 790, 336], front: true, side: 1 }, fl: { at: [0, -790, 336], front: true, side: -1 },
    rr: { at: [2605, 785, 336], front: false, side: 1 }, rl: { at: [2605, -785, 336], front: false, side: -1 },
  },
  // right-hand side; the left is mirrored
  front: {
    kingpin: { top: [10, 700, 560], bottom: [5, 790, 150] },
    aarm: { p1: [-150, 480, 540], p2: [170, 480, 545], b: [10, 700, 560] },
    links: { 'lower-1': { a: [-290, 390, 175], b: [-30, 735, 152] }, 'lower-2': { a: [130, 360, 175], b: [35, 740, 152] }, tie: { a: [-150, 330, 230], b: [-140, 715, 235], rack: true } },
    coil: { on: 'lower-2', s: 0.7, low: [63, 626, 176], top: [80, 585, 650] },
    arb: { drop: [[92, 520, 178], [92, 540, 286]], bar: [[92, 540, 286], [150, 545, 296], [205, 500, 300], [215, 330, 300], [215, 0, 300]] },
  },
  rear: {
    kingpin: { top: [2607, 690, 535], bottom: [2603, 742, 150] },
    links: { 'upper-1': { a: [2500, 470, 520], b: [2580, 690, 536] }, 'upper-2': { a: [2720, 470, 520], b: [2636, 690, 536] }, 'lower-1': { a: [2450, 340, 180], b: [2560, 740, 152] }, 'lower-2': { a: [2700, 330, 170], b: [2646, 745, 152], pad: 0.56 }, toe: { a: [2870, 360, 260], b: [2800, 720, 250] } },
    spring: { on: 'lower-2', s: 0.56, top: [2672, 560, 470] },
    damper: { on: 'hub', low: [2640, 668, 215], top: [2420, 540, 470] },
    arb: { drop: [[2760, 600, 190], [2760, 600, 305]], bar: [[2760, 600, 305], [2810, 590, 312], [2845, 520, 316], [2850, 300, 316], [2850, 0, 316]] },
  },
};

// 1LR-GUE. Published: bore, stroke, vee angle, compression, even firing on shared pins, rev limits, power.
// Not published (engineering estimates): rod length, bore pitch, bank offset, valve sizes and timing, tooth counts.
export const engine = {
  id: 'lfa', code: '1LR-GUE', name: '4.8-litre V10', crankZ: 300, beta: 36, bore: 88, stroke: 79, rod: 150, ch: 31, deck: 221.5, pitch: 100, cr: 12,
  banks: [{ side: 1, x0: 5, cyl: [1, 3, 5, 7, 9] }, { side: -1, x0: 25, cyl: [2, 4, 6, 8, 10] }],
  order: [1, 2, 3, 4, 7, 8, 9, 10, 5, 6],
  fire: { 1: 0, 2: 72, 3: 144, 4: 216, 7: 288, 8: 360, 9: 432, 10: 504, 5: 576, 6: 648 },
  rodW: 19.6, pinD: 20, pinL: 27, dome: 3, skirt: 20,
  crank: { main: 58, pin: 48, mainW: 24, pinHalf: 20.4, cwR: 76, cwA: 62, front: -150, rear: 520, snout: 19, flange: 46 },
  cam: { dir: -1, frontAbs: -72, rear: 34 },
  valve: {
    in: { d: 35, stem: 6, len: 106, w: -19, u: 229, tilt: 12, dx: 19, lift: 10.8, dur: 286, cl: 108, base: 15, oval: 0.72, springW: 3.8, follower: { type: 'slipper', D: 32, hp: -2, q: 9, hr: -11, r: 20, w: 11 } },
    ex: { d: 29.5, stem: 6, len: 104, w: 19.5, u: 228.5, tilt: 13, dx: 17, lift: 10, dur: 276, cl: 110, base: 15, oval: 0.72, springW: 3.8, follower: { type: 'slipper', D: 32, hp: -2, q: 9, hr: -11, r: 20, w: 11 } },
  },
  vvt: { in: 45, ex: 30 },
  // cam drive: crank gear → two idler gears → one chain per bank
  timing: { gear: { z: 26, m: 2.65, x: [-60, -49] }, idler: { z: 39, at: [56.5, 65] }, idlerSprocket: 21, camSprocket: 28, pitch: 8, chainX: -66 },
  rear: { gear: 30, m: 2.5, big: 60, at: [101, -48], sprocket: 15, pump: [152, -86], pumpZ: 16, x: [481, 491], chainX: 498 },
  idle: 1000, redline: 9000, limiter: 9500, revUp: 13300,
  torque: [[1000, 300], [2000, 365], [3000, 410], [3700, 432], [4500, 445], [5500, 458], [6500, 474], [7000, 480], [8000, 470], [8700, 452], [9000, 435], [9500, 380]],
  belt: { x: -138, wheels: [{ id: 'crank', c: [0, 0], r: 66 }, { id: 'alternator', c: [172, -12], r: 29 }, { id: 'idler-r', c: [92, 128], r: 34 }, { id: 'tensioner', c: [6, 116], r: 36, out: true }, { id: 'idler-l', c: [-88, 128], r: 34 }, { id: 'compressor', c: [-176, -22], r: 60 }] },
};
// Tooth counts reproduce every published ratio to three decimals (reverse to 0.1 %).
export const driveline = {
  type: 'two-shaft', name: '6-speed automated sequential', clutchAt: 534, crankZ: 300, propZ: 385, outZ: 295, diff: [2605, 0, 320],
  counter: { za: 27, zb: 34, x: 722, w: 36 }, prop: [1007, 2041],
  gears: [ // driver on the input shaft / driven on the output shaft; loose = shaft carrying the free gear
    { n: '1', za: 13, zb: 42, x: 2326, w: 24, loose: 'out', hub: '12', side: 1 }, { n: '2', za: 16, zb: 35, x: 2262, w: 22, loose: 'out', hub: '12', side: -1 },
    { n: '3', za: 23, zb: 37, x: 2222, w: 19, loose: 'in', hub: '34', side: 1 }, { n: '4', za: 30, zb: 37, x: 2166, w: 18, loose: 'in', hub: '34', side: -1 },
    { n: '5', za: 33, zb: 32, x: 2128, w: 17, loose: 'in', hub: '56', side: 1 }, { n: '6', za: 39, zb: 31, x: 2075, w: 17, loose: 'in', hub: '56', side: -1 },
    { n: 'R', za: 12, zb: 43, x: 2374, w: 20, loose: 'out', hub: 'R', side: -1, idler: 19 },
  ],
  hubs: { 12: { x: 2305, on: 'out' }, 34: { x: 2203, on: 'in' }, 56: { x: 2110, on: 'in' }, R: { x: 2410, on: 'out' } },
  ratios: { 1: 3.231, 2: 2.188, 3: 1.609, 4: 1.233, 5: 0.97, 6: 0.795, R: 3.587 }, final: 3.417, finalZ: [12, 41], rolling: 2.145,
  shiftTime: 0.2, vmax: 325, mass: 1480, cd: 0.31, area: 2.05, shiftUp: 8800, launch: 5000, gripA: 8.35, eff: 0.88,
};
