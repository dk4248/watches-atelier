// Exact geometry and motion of a Wankel engine. Angles in degrees unless named rad; the plane is the engine's
// (y, z) with the shaft at the origin; positive angles turn +y towards +z, which is the way the shaft runs.
//
// The rotor's centre rides the eccentric. An internal gear in the rotor rolls on a fixed gear two thirds its
// size, so the rotor turns at a third of the shaft. A point R out on the rotor then draws the trochoid the
// housing is ground to (moved outwards by a). The rotor's flanks are the inner envelope of that same housing
// seen from the rotor, less a running clearance.
//
// spec: { R, a, e, b, tip, clear, cr, rotors: [{ x, phase }], ports: { io1, ic1, io2, ic2, eo, ec }, torque }
const D = Math.PI / 180, TAU = Math.PI * 2;
const mod = (a, b) => ((a % b) + b) % b;

export function rotaryMath(s) {
  const { R, a, e, b } = s, tip = s.tip ?? a, n = s.rotors.length;
  // the flank facing the plugs is at top dead centre when the eccentric points at the plugs (−y)
  const rotors = s.rotors.map((r, k) => ({ id: k + 1, k, x: r.x, phase: r.phase }));
  const ecc = (r, th) => (th + r.phase + 180) * D;           // direction of the eccentric, rad
  const turn = (r, th) => ((th + r.phase) / 3 + 120) * D;    // direction of apex 0, rad
  const centre = (r, th) => { const q = ecc(r, th); return [e * Math.cos(q), e * Math.sin(q)]; };
  const apex = (r, th, k, rad = R) => { const c = centre(r, th), q = turn(r, th) + (k * TAU) / 3; return [c[0] + rad * Math.cos(q), c[1] + rad * Math.sin(q)]; };

  // --- housing: trochoid with its waist on the y axis, moved out along its normal by a. t = apex direction, rad
  const base = (t) => [-e * Math.cos(3 * t) + R * Math.cos(t), -e * Math.sin(3 * t) + R * Math.sin(t)];
  const normal = (t) => { const dx = 3 * e * Math.sin(3 * t) - R * Math.sin(t), dy = -3 * e * Math.cos(3 * t) + R * Math.cos(t), l = Math.hypot(dx, dy); return [dy / l, -dx / l]; };
  const wall = (t, off = a) => { const p = base(t), q = normal(t); return [p[0] + q[0] * off, p[1] + q[1] * off]; };
  const lean = (t) => { const q = normal(t); return Math.asin(q[0] * Math.sin(t) - q[1] * Math.cos(t)); }; // seal against the wall's normal, rad
  // signed distance to the wall (negative inside): Newton on the nearest foot point, t0 = a first guess
  const wallDist = (y, z, t0 = null) => {
    let t = t0; if (t === null) { let m = 1e9; for (let k = 0; k < 72; k++) { const q = (k * TAU) / 72, p = base(q), d = (p[0] - y) ** 2 + (p[1] - z) ** 2; if (d < m) { m = d; t = q; } } }
    for (let i = 0; i < 24; i++) { const p = base(t), dx = 3 * e * Math.sin(3 * t) - R * Math.sin(t), dy = -3 * e * Math.cos(3 * t) + R * Math.cos(t), ax = 9 * e * Math.cos(3 * t) - R * Math.cos(t), ay = 9 * e * Math.sin(3 * t) - R * Math.sin(t), ux = p[0] - y, uy = p[1] - z, g = ux * dx + uy * dy, h = dx * dx + dy * dy + ux * ax + uy * ay, d = g / (h > 1 ? h : dx * dx + dy * dy); t -= Math.max(-0.2, Math.min(0.2, d)); if (Math.abs(d) < 1e-13) break; }
    const p = base(t), q = normal(t); return (y - p[0]) * q[0] + (z - p[1]) * q[1] - a;
  };
  // Apex seal: a bar whose nose is a cylinder of radius `tip`; it slides in its slot until the nose meets the wall.
  // sealR = distance of the nose's centre from the rotor's centre (exactly R when tip = a).
  const sealR = (t) => {
    if (tip === a) return R; let q = R + (a - tip) / Math.cos(lean(t)); const c = [-e * Math.cos(3 * t), -e * Math.sin(3 * t)], ux = Math.cos(t), uy = Math.sin(t);
    for (let i = 0; i < 12; i++) { const f = wallDist(c[0] + ux * q, c[1] + uy * q, t) + tip; q -= f / Math.cos(lean(t)); if (Math.abs(f) < 1e-11) break; } return q;
  };

  // --- rotor flank in the rotor's own frame (apex 0 at angle 0): along each direction the closest the wall ever comes
  const inner = (psi) => {
    const ray = (q) => { const cx = -e * Math.cos(3 * q), cy = -e * Math.sin(3 * q), ux = Math.cos(psi + q), uy = Math.sin(psi + q); let r = R - 6; for (let i = 0; i < 40; i++) { const y = cx + ux * r, z = cy + uy * r, d = wallDist(y, z, Math.atan2(z, y)); r -= d; if (Math.abs(d) < 1e-10) break; } return r; };
    let best = 1e9, bq = 0; for (let k = 0; k < 90; k++) { const q = (k * Math.PI) / 90, r = ray(q); if (r < best) { best = r; bq = q; } }
    let h = Math.PI / 90; for (let i = 0; i < 80; i++) { const l = ray(bq - h), r = ray(bq + h); if (l < best) { best = l; bq -= h; } else if (r < best) { best = r; bq += h; } else h /= 2; if (h < 1e-9) break; } return best;
  };
  const NF = 120, clear = s.clear ?? 0.5; let cache = null; // samples from apex to apex
  const flankR = (psi) => {
    if (!cache) { cache = []; for (let k = 0; k <= NF / 2; k++) cache.push(inner((k * TAU) / 3 / NF)); }
    let q = mod(psi, TAU / 3); if (q > TAU / 6) q = TAU / 3 - q; const f = (q / (TAU / 3)) * NF, i = Math.min(NF / 2 - 1, Math.floor(f)), u = f - i, P = (k) => cache[k < 0 ? 0 : k > NF / 2 ? NF - k : k], p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), p0 = i ? P(i - 1) : 2 * p1 - p2;
    return p1 + 0.5 * u * (p2 - p0 + u * (2 * p0 - 5 * p1 + 4 * p2 - p3 + u * (3 * (p1 - p2) + p3 - p0))) - clear;
  };
  const outline = (N = 240) => Array.from({ length: N }, (_, k) => { const q = (k * TAU) / N, r = flankR(q); return [r * Math.cos(q), r * Math.sin(q)]; });
  const covers = (r, th, y, z, grow = 0) => { const c = centre(r, th), dy = y - c[0], dz = z - c[1]; return Math.hypot(dy, dz) < flankR(Math.atan2(dz, dy) - turn(r, th)) + grow; };

  // --- working chambers: chamber j trails from apex j to apex j + 1; its 1080° cycle starts at combustion top centre
  const cycle = (r, th, j) => mod(th + r.phase + 360 * j, 1080);
  const stroke1 = 3 * Math.sqrt(3) * e * (R + a) * b, cr = s.cr ?? 9, vmin = stroke1 / (cr - 1); // mm³ per chamber
  const volume = (deg) => vmin + (stroke1 / 2) * (1 - Math.cos((2 / 3) * deg * D));
  const phaseName = (deg) => (deg < 270 ? 'expansion' : deg < 540 ? 'exhaust' : deg < 810 ? 'intake' : 'compression');
  // outline of a chamber in the engine plane: along the wall from the trailing to the leading apex, and the rotor under it
  const chamber = (r, th, j, N = 12, inset = 0) => {
    const t0 = turn(r, th), q0 = t0 + (j * TAU) / 3, c = centre(r, th), W = [], F = [];
    for (let i = 0; i <= N; i++) { const q = q0 + ((i / N) * TAU) / 3, rr = flankR(q - t0) + inset; W.push(wall(q, a - inset)); F.push([c[0] + rr * Math.cos(q), c[1] + rr * Math.sin(q)]); } return { W, F };
  };
  // which chamber a point of the side wall lies in (−1: under the rotor)
  const where = (r, th, y, z) => { if (covers(r, th, y, z)) return -1; const c = centre(r, th); return Math.floor(mod(Math.atan2(z - c[1], y - c[0]) - turn(r, th), TAU) / (TAU / 3)) % 3; };
  // place on the wall (apex direction, rad) reached by a chamber's leading / trailing apex when its cycle stands at deg
  const trailAt = (deg) => (deg / 3 + 120) * D, leadAt = (deg) => (deg / 3 + 240) * D;
  const P = s.ports, exhaust = P && { open: leadAt(P.eo), close: trailAt(P.ec) };
  // share of peak pressure, for lights and sound only
  const pressure = (deg, load = 1) => { const x = mod(deg, 1080); if (x > 860) return 0.02 + 0.3 * load * Math.pow(volume(1080) / volume(x), 1.35); if (x < 195) return 0.02 + load * Math.min(1, 0.3 + x / 40) * Math.min(1, 2.6 * Math.pow(volume(0) / volume(x), 1.3)); return 0.03; };
  const torque = (rpm) => { const T = s.torque; if (!T) return 0; if (rpm <= T[0][0]) return T[0][1] * Math.max(0, rpm / T[0][0]); for (let i = 1; i < T.length; i++) if (rpm <= T[i][0]) { const u = (rpm - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * u; } return Math.max(0, T[T.length - 1][1] * (1 - (rpm - T[T.length - 1][0]) / 900)); };
  // what the firing display and the sound ask for: every rotor fires once per turn of the shaft
  const cyl = Object.fromEntries(rotors.map((r) => [r.id, r])), stroke = (r, th) => ({ a: mod(th + r.phase, 360) });
  return { spec: s, rotary: true, cyl, stroke, rotors, n, ecc, turn, centre, apex, base, normal, wall, lean, wallDist, sealR, flankR, outline, covers, cycle, volume, vmin, stroke1, phaseName, chamber, where, leadAt, trailAt, exhaust, pressure, torque };
}
// the same from a car's engine spec
export const rotaryOf = (engine) => rotaryMath({ ...engine.rotary, torque: engine.torque });
