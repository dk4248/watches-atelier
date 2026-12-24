// Aston Martin DBS 770 Ultimate: numbers shared by the builder and the live kinematics. mm, degrees, rpm.
// Frame: x rearward from the front axle, y right, z up. Published: bore, stroke, vee, power, ratios, sizes.
// Engineering estimates: bore pitch, rod, deck, valve sizes and timing, chain teeth, turbo and pump positions.
export const engine = {
  id: 'dbs', code: 'AE31', name: '5.2 twin-turbo V12', crankZ: 330, beta: 30, bore: 89, stroke: 69.7, rod: 150, ch: 32, deck: 217, pitch: 103, cr: 9.2,
  banks: [{ side: 1, x0: 40, cyl: [1, 2, 3, 4, 5, 6] }, { side: -1, x0: 61.5, cyl: [7, 8, 9, 10, 11, 12] }],
  order: [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10], fire: { 1: 0, 7: 60, 5: 120, 11: 180, 3: 240, 9: 300, 6: 360, 12: 420, 2: 480, 8: 540, 4: 600, 10: 660 },
  rodW: 21, pinD: 22, pinL: 28, dome: 1.5, skirt: 21, pocket: 5.5, crownT: 17,
  crank: { main: 62, pin: 52, mainW: 25, pinHalf: 21.8, cwR: 74, cwA: 62, front: -96, rear: 640, snout: 14.5, flange: 48 },
  cam: { dir: 1, frontAbs: -40, rear: 36 },
  valve: {
    in: { d: 35, stem: 6, len: 104, w: -19.5, u: 223, tilt: 16, dx: 19, lift: 10, dur: 236, cl: 110, base: 17, springW: 3.4, springR: 11, follower: { type: 'roller', D: 34, hp: -2, q: 12, hr: 8.3, r: 8.5, w: 9, lean: 5 } },
    ex: { d: 30, stem: 6, len: 102, w: 18, u: 222.5, tilt: 17, dx: 17, lift: 9.5, dur: 232, cl: 112, base: 17, springW: 3.4, springR: 11, follower: { type: 'roller', D: 34, hp: -2, q: 12, hr: 8.3, r: 8.5, w: 9, lean: 5 } },
  },
  vvt: { in: 40, ex: 30 }, timing: { pitch: 6.35, crank: 19, cam: 38, xR: -56, xL: -69 }, turbo: true, idle: 700, redline: 7000, limiter: 7200, revUp: 9000,
  torque: [[700, 380], [1000, 520], [1500, 790], [1800, 900], [3000, 900], [5000, 900], [5500, 885], [6000, 862], [6500, 832], [7000, 765], [7200, 700]],
  belt: { x: -128, wheels: [{ id: 'crank', c: [0, 0], r: 92 }, { id: 'alternator', c: [205, 20], r: 30 }, { id: 'idler-r', c: [118, 128], r: 34, out: true }, { id: 'pump', c: [0, 196], r: 62 }, { id: 'tensioner', c: [-112, 118], r: 36, out: true }, { id: 'compressor', c: [-196, 8], r: 58 }] },
};

// ZF 8HP: four simple planetary sets and five shift elements. These tooth counts reproduce all nine
// published ratios. e = [sun1+sun2, ring1, carrier1+ring4, ring2+sun3, ring3+sun4, carrier3] speeds for input 1.
const Zp = { 1: [48, 96], 2: [54, 96], 3: [69, 111], 4: [24, 96] };
const LAW = { 1: 'ABC', 2: 'ABE', 3: 'BCE', 4: 'BDE', 5: 'BCD', 6: 'CDE', 7: 'ACD', 8: 'ADE', R: 'ABD' };
export function solveGear(on) { // unknowns: s12, r1, c1, r2, r3, c3, out; input = carrier2 = 1
  const N = 7, A = [], b = [], eq = (o, v = 0) => { const r = new Array(N).fill(0); for (const [k, q] of Object.entries(o)) r[k] = q; A.push(r); b.push(v); }, [a1, b1] = Zp[1], [a2, b2] = Zp[2], [a3, b3] = Zp[3], [a4, b4] = Zp[4];
  eq({ 0: a1, 1: b1, 2: -(a1 + b1) }); eq({ 0: a2, 3: b2 }, a2 + b2); eq({ 3: a3, 4: b3, 5: -(a3 + b3) }); eq({ 4: a4, 2: b4, 6: -(a4 + b4) });
  if (on.includes('A')) eq({ 0: 1 }); if (on.includes('B')) eq({ 1: 1 }); if (on.includes('C')) eq({ 4: 1 }, 1); if (on.includes('D')) eq({ 5: 1, 6: -1 }); if (on.includes('E')) eq({ 3: 1, 4: -1 });
  for (let i = 0; i < N; i++) { let p = i; for (let k = i; k < N; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; for (let k = 0; k < N; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j < N; j++) A[k][j] -= f * A[i][j]; b[k] -= f * b[i]; } } return b.map((v, i) => v / A[i][i]);
}
const EL = Object.fromEntries(Object.entries(LAW).map(([g, on]) => [g, solveGear(on)]));
export const driveline = {
  type: 'zf8', name: '8-speed automatic', planets: Zp, law: LAW, elements: EL, gx: 2150, gz: 390, sets: { 1: 2392, 2: 2446, 3: 2556, 4: 2672 }, transfer: [45, 45], bevel: [14, 41], diff: [2805, 65, 340], pinY: 130,
  primary: 1, final: 41 / 14, finalZ: [14, 41], ratios: Object.fromEntries(Object.entries(EL).map(([g, e]) => [g, Math.abs(1 / e[6])])), rolling: 2.183,
  shiftTime: 0.16, shiftShow: 2.4, vmax: 340, mass: 1845, cd: 0.36, area: 2.3, shiftUp: 6850, gripA: 8.2, eff: 0.9, launch: 2400, clutchTorque: 1900, inertia: 0.32,
  kinds: (spin, D, smooth) => { // element angles are integrated, so a change of gear glides from one set of speeds to the next
    const st = { p: null, t: 0, e: new Array(7).fill(0), in: 0, k: { A: 0, B: 0, C: 0, D: 0, E: 0 } }, key = (g) => (g < 0 ? 'R' : String(g)), pl = (a, b, sun, car) => -((sun - car) * a) / ((b - a) / 2);
    return { zf8(s) {
      const out = s.output, dO = st.p === null ? 0 : out - st.p; st.p = out; const dt = Math.min(0.1, Math.max(0, s.t - st.t)); st.t = s.t;
      const from = s.shift ? s.shiftFrom : s.gear, to = s.shift ? s.shiftTo : s.gear, f = s.shift ? smooth((s.shift - 0.2) / 0.6) : 1, ra = from ? D.ratios[key(from)] * Math.sign(from) : 0, rb = to ? D.ratios[key(to)] * Math.sign(to) : 0;
      if (from || to) { const ea = D.elements[key(from || to)], eb = D.elements[key(to || from)], da = dO * (ra || rb), db = dO * (rb || ra), dIn = da + (db - da) * f; st.in += dIn; for (let k = 0; k < 6; k++) st.e[k] += ea[k] * da * (1 - f) + eb[k] * db * f; }
      st.e[6] = out; const [s12, r1, c1, r2, r3, c3] = st.e, c2 = st.in;
      spin('zf:pump', s.crank); spin('zf:turbine', st.in); spin('zf:s1', s12); spin('zf:r1', r1); spin('zf:c1', c1); spin('zf:c2', c2); spin('zf:r2', r2); spin('zf:r3', r3); spin('zf:c3', c3); spin('zf:c4', out);
      const P = D.planets; spin('zf:pl1', pl(...P[1], s12, c1)); spin('zf:pl2', pl(...P[2], s12, c2)); spin('zf:pl3', pl(...P[3], r2, c3)); spin('zf:pl4', pl(...P[4], r3, out));
      const on = (g) => (g ? D.law[key(g)] : ''), cur = f < 0.5 ? on(from) : on(to); for (const k of 'ABCDE') { const w = cur.includes(k) ? 1 : 0; st.k[k] += Math.max(-dt * 5, Math.min(dt * 5, w - st.k[k])); spin(`zf:press${k}`, 0, 2.6 * st.k[k]); }
      const pin = -out; spin('zf:out', out); spin('zf:pin', pin); const c = (pin * D.bevel[0]) / D.bevel[1]; spin('diff:cage', c); spin('diff:l', c); spin('diff:r', c); spin('prop', s.crank);
    } };
  },
};
export const chassis = {
  wheelbase: 2805, trackF: 1665, trackR: 1645, steerRatio: 13.09, lockInner: 35,
  corners: { fr: { at: [0, 832, 350], front: true, side: 1 }, fl: { at: [0, -832, 350], front: true, side: -1 }, rr: { at: [2805, 822, 348], front: false, side: 1 }, rl: { at: [2805, -822, 348], front: false, side: -1 } },
  front: { kingpin: { top: [35, 705, 560], bottom: [-10, 775, 165] }, aarm: { p1: [-150, 480, 520], p2: [170, 490, 525], b: [35, 705, 560] }, larm: { p1: [-230, 390, 175], p2: [220, 410, 170], b: [-10, 775, 165] }, links: { tie: { a: [-150, 350, 235], b: [-160, 745, 260], rack: true } }, coil: { on: 'hub', low: [10, 690, 210], top: [40, 610, 740] }, arb: { drop: [[60, 640, 190], [60, 640, 300]], bar: [[60, 640, 300], [-60, 610, 285], [-190, 520, 245], [-210, 440, 240], [-210, 0, 240]] } },
  rear: { kingpin: { top: [2805, 700, 545], bottom: [2800, 770, 165] }, links: { 'upper-1': { a: [2660, 470, 520], b: [2770, 695, 545] }, 'upper-2': { a: [2940, 470, 525], b: [2842, 695, 545] }, 'lower-1': { a: [2620, 380, 190], b: [2765, 768, 165] }, 'lower-2': { a: [2930, 340, 185], b: [2842, 768, 165], pad: 0.56 }, toe: { a: [3060, 390, 255], b: [2960, 742, 260] } }, coil: { on: 'hub', low: [2830, 690, 225], top: [2800, 610, 700] }, arb: { drop: [[2930, 640, 200], [2930, 640, 320]], bar: [[2930, 640, 320], [3040, 620, 330], [3090, 520, 330], [3090, 0, 330]] } },
};
