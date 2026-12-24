// Engine kinematics shared by the model builder (cars/lib/engine.mjs) and the live animation, so the
// ground cam lobes, the followers, the valves and the pistons agree to the micrometre.
//
// Frame: x rearward, y right, z up; origin on the crank axis (z = 0 there). The crank turns + about x,
// which is clockwise seen from the front. theta = crank angle in degrees, 0 = cylinder 1 at firing TDC.
//
// Bank frame (x, w, u): u runs from the crank up the cylinder axis, w points outboard (exhaust side).

const D2R = Math.PI / 180, TAU = Math.PI * 2;
export const mod = (a, n) => ((a % n) + n) % n;

// spec: { beta, bore, stroke, rod, ch, deck, pitch, banks: [{ side, x0, cyl: [ids] }], fire: { id: deg },
//         valve: { in, ex }, cam: { dir } }
// valve: { d, stem, len, w, u, tilt, dx, lift, dur, cl, follower: { D, hp, q, hr, r }, base }
//   w,u = valve-head centre (closed) in the bank frame, tilt = lean from the bank axis, dx = ± spacing along x
//   cl = crank degrees of peak lift after (in) / before (ex) the gas-exchange TDC
export function engineMath(s) {
  const r = s.stroke / 2, L = s.rod, beta = s.beta * D2R, rev = s.rev || 1; // rev −1: the crank turns the other way about x
  const cyl = {}, pins = [];
  for (const b of s.banks) b.cyl.forEach((id, k) => { cyl[id] = { id, bank: b, side: b.side, k, x: b.x0 + k * s.pitch, T: s.fire[id] }; });
  // crank pins: one per cylinder pair; psi0 = pin angle at theta 0 (0 = straight up, + turns with the crank)
  const n = s.banks[0].cyl.length;
  if (s.boxer) Object.values(cyl).sort((a, b) => a.x - b.x).forEach((q, k) => { q.pin = k; q.psi0 = -q.side * s.beta - rev * q.T; pins.push({ k, x: q.x, psi: [q.psi0], cyl: [q.id] }); }); // every rod has its own pin
  else for (let k = 0; k < n; k++) {
    const c = s.banks.map((b) => cyl[b.cyl[k]]), a = c.map((q) => -q.side * s.beta - rev * q.T);
    pins.push({ k, x: c.reduce((t, q) => t + q.x, 0) / c.length, psi: c.map((_, j) => a[j]), cyl: c.map((q) => q.id) });
    c.forEach((q, j) => { q.pin = k; q.psi0 = a[j]; });
  }
  // bank frame → (y, z)
  const toYZ = (side, w, u) => [side * (u * Math.sin(beta) + w * Math.cos(beta)), u * Math.cos(beta) - w * Math.sin(beta)];

  // piston pin distance from the crank axis along the bank, and the rod's lean
  function slider(c, theta) {
    const g = (theta - c.T) * D2R, sn = (r / L) * Math.sin(g), pin = r * Math.cos(g) + L * Math.sqrt(1 - sn * sn);
    return { pin, crown: pin + s.ch, lean: Math.asin(sn), g };
  }
  // crank pin position (y, z)
  const pinYZ = (c, theta) => { const p = (rev * theta + c.psi0) * D2R; return [-r * Math.sin(p), r * Math.cos(p)]; };

  // valve lift, d = crank degrees from peak
  function lift(v, d) { const u = Math.abs(d) / (v.dur / 2); if (u >= 1) return 0; const q = 1 - u * u; return v.lift * q * q * (1 + 0.42 * u * u); }
  const peakAt = (c, kind, vvt = 0) => (kind === 'in' ? c.T + 360 + s.valve.in.cl - vvt : c.T + 360 - s.valve.ex.cl + vvt);
  const valveLift = (c, kind, theta, vvt = 0) => { let d = mod(theta - peakAt(c, kind, vvt), 720); if (d > 360) d -= 720; return lift(s.valve[kind], d); };

  // two-stage lift: the small inner cam of valve j (0, 1) of a cylinder, when `low` is given for that kind
  const lowV = (v, j) => ({ lift: v.low.lift[j], dur: v.low.dur });
  const valveLiftLow = (c, kind, j, theta, vvt = 0) => { const v = s.valve[kind]; let d = mod(theta - peakAt(c, kind, vvt), 720); if (d > 360) d -= 720; return lift(lowV(v, j), d); };

  // valve frame in the bank plane: a = axis (head → tip), e = across, towards the spark plug
  function valveFrame(kind) {
    const v = s.valve[kind], t = v.tilt * D2R, q = kind === 'in' ? -1 : 1;
    const a = [q * Math.sin(t), Math.cos(t)], e = [-q * Math.cos(t), Math.sin(t)], head = [v.w, v.u], tip = [v.w + a[0] * v.len, v.u + a[1] * v.len];
    return { v, a, e, head, tip, at: (x, y) => [tip[0] + e[0] * x + a[0] * y, tip[1] + e[1] * x + a[1] * y] };
  }
  // finger follower at lift h: rotation and roller-centre, in valve-frame coordinates (e, a)
  function follower(kind, h) {
    const f = s.valve[kind].follower; if (f.type === 'bucket') return { th: 0, C: [0, f.hb - h] }; let th = Math.asin(h / f.D);
    for (let k = 0; k < 3; k++) th = Math.asin((h + f.hp * (1 - Math.cos(th))) / f.D);
    const vx = f.q - f.D, vy = f.hr - f.hp, c = Math.cos(th), q = Math.sin(th);
    return { th, C: [f.D + vx * c - vy * q, f.hp + vx * q + vy * c] };
  }
  const camCentre = (kind) => { const v = s.valve[kind], f = v.follower, F = valveFrame(kind); if (f.type === 'bucket') return F.at(0, f.hb + v.base); return F.at(f.q + (f.lean || 0), f.hr + Math.sqrt((v.base + f.r) ** 2 - (f.lean || 0) ** 2)); };

  // ground lobe outline in the bank plane (w, u) about the cam centre, peak facing the follower at cam angle 0.
  // sg = sense of the cam's rotation in the bank plane (+1 = w → u)
  function lobe(kind, sg, N = 180, w = null) {
    if (s.valve[kind].follower.type === 'bucket') { // flat tappet: envelope of its face, support function base + lift
      const v = w ? { ...w, base: s.valve[kind].base } : s.valve[kind], a = valveFrame(kind).a, P = [];
      for (let k = 0; k < N; k++) { const phi = (k / N) * 360 - 180, h = lift(v, phi * 2), dh = (lift(v, (phi + 0.05) * 2) - lift(v, (phi - 0.05) * 2)) / (0.1 * D2R), t = -sg * phi * D2R, c = Math.cos(t), q = Math.sin(t), n0 = [-a[0] * c + a[1] * q, -a[0] * q - a[1] * c], H = v.base + h, d = -sg * dh; P.push([n0[0] * H - n0[1] * d, n0[1] * H + n0[0] * d]); }
      return P;
    }
    const v = s.valve[kind], F = valveFrame(kind), O = camCentre(kind), P = [];
    for (let k = 0; k < N; k++) {
      const phi = ((k / N) * 360 - 180), h = lift(v, phi * 2), C = F.at(...follower(kind, h).C), d = [C[0] - O[0], C[1] - O[1]], a = -sg * phi * D2R, c = Math.cos(a), q = Math.sin(a);
      P.push([d[0] * c - d[1] * q, d[0] * q + d[1] * c]);
    }
    // offset the pitch curve inwards by the roller radius
    const out = P.map((p, k) => { const a = P[(k + N - 1) % N], b = P[(k + 1) % N]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (nx * p[0] + ny * p[1] > 0) { nx = -nx; ny = -ny; } return [p[0] + nx * v.follower.r, p[1] + ny * v.follower.r]; });
    return out;
  }
  // cam angle (degrees of cam rotation, in the direction the cam turns) at which a cylinder's lobe peaks
  const camPeak = (c, kind) => peakAt(c, kind) / 2;

  const torque = (rpm) => { const t = s.torque; if (!t) return 0; if (rpm <= t[0][0]) return t[0][1] * Math.max(0, rpm / t[0][0]); for (let k = 1; k < t.length; k++) if (rpm <= t[k][0]) { const f = (rpm - t[k - 1][0]) / (t[k][0] - t[k - 1][0]); return t[k - 1][1] + (t[k][1] - t[k - 1][1]) * f; } return Math.max(0, t[t.length - 1][1] * (1 - (rpm - t[t.length - 1][0]) / 900)); };

  // stroke of a cylinder: 0 power, 1 exhaust, 2 intake, 3 compression, with progress 0..1
  function stroke(c, theta) { const a = mod(theta - c.T, 720); return { a, k: Math.floor(a / 180), t: (a % 180) / 180 }; }
  // crude in-cylinder pressure (bar) for display: polytropic compression, fast burn, expansion
  function pressure(c, theta, load = 1) {
    const a = mod(theta - c.T + 360, 720) - 360, cr = s.cr || 11, V = (g) => 1 / (cr - 1) + (r + L - (r * Math.cos(g * D2R) + Math.sqrt(L * L - (r * Math.sin(g * D2R)) ** 2))) / s.stroke, Vc = 1 / (cr - 1), pi = 0.35 + 0.65 * load * (s.boost || 1);
    if (a < -180 || a > 180) return a > 180 ? 1.1 : pi;
    const p = pi * Math.pow(V(-180) / V(a), 1.32), burn = a < -12 ? 0 : 1 - Math.exp(-5 * Math.pow(Math.min(1, (a + 12) / 52), 2.4));
    return p + burn * pi * 38 * load * Math.pow(Vc / V(a), 1.28) + (a > 140 ? 0 : 0);
  }
  return { spec: s, r, L, beta, cyl, pins, n, toYZ, slider, pinYZ, lift, peakAt, valveLift, valveFrame, follower, camCentre, lobe, camPeak, torque, stroke, pressure, valveLiftLow, lowV, rev };
}

// ---- belts and chains --------------------------------------------------------------------------------
// wheels: [{ c: [y, z], r, out }] in running order (counter-clockwise loop in the y→z plane); out = true
// when the belt passes on the wheel's outer side (idler or slipper pressing from outside).
export function loop(wheels) {
  const n = wheels.length, rho = wheels.map((w) => (w.out ? -w.r : w.r)), phi = [], A = [], B = [];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, dx = wheels[j].c[0] - wheels[i].c[0], dy = wheels[j].c[1] - wheels[i].c[1], D = Math.hypot(dx, dy);
    const f = Math.atan2(dy, dx) - Math.asin(Math.max(-1, Math.min(1, (rho[j] - rho[i]) / D))); phi.push(f);
    const nx = -Math.sin(f), ny = Math.cos(f);
    A.push([wheels[i].c[0] - rho[i] * nx, wheels[i].c[1] - rho[i] * ny]); B.push([wheels[j].c[0] - rho[j] * nx, wheels[j].c[1] - rho[j] * ny]);
  }
  const seg = []; let len = 0;
  for (let i = 0; i < n; i++) {
    const p = (i + n - 1) % n; let d = phi[i] - phi[p];
    if (rho[i] > 0) d = mod(d, TAU); else d = -mod(-d, TAU);
    if (Math.abs(Math.abs(d) - TAU) < 1e-6) d = 0;
    const l = Math.abs(rho[i] * d);
    seg.push({ arc: true, i, s: len, l, a: phi[p], d, c: wheels[i].c, rho: rho[i] }); len += l;
    const q = Math.hypot(B[i][0] - A[i][0], B[i][1] - A[i][1]); seg.push({ arc: false, i, s: len, l: q, a: phi[i], p: A[i] }); len += q;
  }
  function at(s) {
    s = mod(s, len); let k = 0; while (k + 1 < seg.length && seg[k + 1].s <= s) k++;
    const g = seg[k], t = s - g.s;
    if (!g.arc) return [g.p[0] + Math.cos(g.a) * t, g.p[1] + Math.sin(g.a) * t, g.a];
    const a = g.a + (g.l ? (g.d * t) / g.l : 0); return [g.c[0] + g.rho * Math.sin(a), g.c[1] - g.rho * Math.cos(a), a];
  }
  return { len, at, seg, wheels };
}
export const sprocketR = (z, pitch) => pitch / (2 * Math.sin(Math.PI / z));
// Chain loop with a whole, even number of links: the wheel marked `tension` is moved along `dir` until it fits.
export function chainLoop(wheels, pitch) {
  const w = wheels.map((q) => ({ ...q, c: q.c.slice(), r: q.z ? sprocketR(q.z, pitch) : q.r })), t = w.find((q) => q.dir);
  let L = loop(w); const N = 2 * Math.round(L.len / pitch / 2);
  if (t) for (let k = 0; k < 40; k++) { const e = N * pitch - L.len; if (Math.abs(e) < 1e-4) break; const h = 0.01; const c0 = t.c.slice(); t.c = [c0[0] + t.dir[0] * h, c0[1] + t.dir[1] * h]; const g = (loop(w).len - L.len) / h || 1; const st = Math.max(-3, Math.min(3, e / g)); t.c = [c0[0] + t.dir[0] * st, c0[1] + t.dir[1] * st]; L = loop(w); }
  L.N = N; L.pitch = L.len / N; return L;
}
// phase so that a chain roller sits in a tooth gap of wheel i: returns the wheel's angle offset (rad)
export function toothPhase(L, i) { const g = L.seg.find((q) => q.arc && q.i === i), s0 = Math.ceil((g.s + g.l / 2) / L.pitch) * L.pitch, p = L.at(s0), c = g.c; return Math.atan2(p[1] - c[1], p[0] - c[0]); }
