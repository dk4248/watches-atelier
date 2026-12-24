// The sound of an engine, computed from the engine: no recordings. Runs inside an AudioWorklet, so it must
// stay free of imports. createVoice(car, sampleRate) → { set(params), render(L, R) }.
//
// Every cylinder opens its exhaust valve at its own crank angle and lets a pressure pulse into the pipes:
// a sharp front (the gas is still at several bar), then the rest pushed out by the piston. The pulses of a
// bank meet in its collector, run down a pipe that reflects part of them (its length sets the resonance), and
// leave through a silencer. On the intake side each cylinder pulls on the air in the plenum. The firing order
// alone makes an even-firing V10 howl and a 90/54-degree one growl.
export function createVoice(car, sr) {
  const n = car.cyl.length, TAU = Math.PI * 2, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const P = { rpm: car.idle, load: 0, boost: 0, vol: 0, cut: 0 }, S = { rpm: car.idle, load: 0, boost: 0, vol: 0, cut: 0 };
  let phase = 0, seed = 1234567; const rnd = () => { seed = (seed * 1664525 + 1013904223) | 0; return seed / 2147483648; };
  // one pole low-pass, resonator, fractional delay line
  const lp = () => { let y = 0; return (x, a) => (y += a * (x - y)); };
  const reso = (f, q) => { let y1 = 0, y2 = 0, x1 = 0, x2 = 0, b0 = 0, a1 = 0, a2 = 0; const tune = (fr, qq) => { const w = (TAU * clamp(fr, 20, sr * 0.45)) / sr, al = Math.sin(w) / (2 * qq), a0 = 1 + al; b0 = al / a0; a1 = (-2 * Math.cos(w)) / a0; a2 = (1 - al) / a0; }; tune(f, q); const go = (x) => { const y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; go.tune = tune; return go; };
  const line = (max) => { const N = Math.ceil(max * sr) + 4, b = new Float32Array(N); let w = 0; return { put(x) { b[w] = x; if (++w >= N) w = 0; }, get(t) { const d = t * sr; let r = w - 1 - d; while (r < 0) r += N; const i = r | 0, f = r - i; return b[i] + (b[(i + 1) % N] - b[i]) * f; } }; };
  // cylinders: small differences in pipe length and strength, as on a real engine
  const C = car.cyl.map((c, k) => ({ evo: (c.fire + car.evo) % 720, ivo: (c.fire + 360) % 720, bank: c.bank, d: (car.header * (1 + 0.05 * Math.sin(k * 2.4))) / 560, g: 1 + 0.07 * Math.sin(k * 5.1 + 1), age: 1e9, amp: 0, rate: 0, head: line(0.004) }));
  const banks = [0, 1].map((b) => { const L = car.pipe * (b ? 1.035 : 1); return { L: L / 520, line: line(0.03), damp: lp(), a: lp(), tail: reso(car.tail[0] * (b ? 1.02 : 1), 1.6), tail2: reso(car.tail[1] * (b ? 0.98 : 1), 2.2), out: 0 }; });
  const intakeR = car.intake.map(([f, q]) => reso(f, q)), noiseA = lp(), noiseB = lp(), hush = lp(), dcL = lp(), dcR = lp(), roll = lp(), airL = lp(), airR = lp(), whine = { p: 0, q: 0, t: 0 };
  const room = [0.0113, 0.0171, 0.0237, 0.0311].map((t) => ({ t, l: line(0.05), f: lp() })); let pop = 0, popT = 0, popEnv = 0, lastLoad = 0, over = 0;
  return {
    set(o) { Object.assign(P, o); }, state: S,
    render(L, R) {
      const N = L.length;
      for (let i = 0; i < N; i++) {
        const k = 60 / sr; S.rpm += (P.rpm - S.rpm) * k * 0.9; S.load += (P.load - S.load) * k * 0.5; S.boost += (P.boost - S.boost) * k * 0.2; S.vol += (P.vol - S.vol) * k * 0.15; S.cut = P.cut;
        const deg = (S.rpm * 6) / sr, p0 = phase; phase += deg; const hi = clamp(S.rpm / car.redline, 0, 1.1), load = S.load; let ex0 = 0, ex1 = 0, inn = 0; const wrapped = phase >= 720; if (wrapped) phase -= 720;
        for (let c = 0; c < n; c++) {
          const q = C[c], hit = wrapped ? q.evo >= p0 || q.evo < phase : q.evo >= p0 && q.evo < phase;
          if (hit) { q.age = 0; q.amp = q.g * (0.2 + 0.8 * load) * (S.cut ? 0.12 : 1) * (1 + 0.05 * rnd() + (1 - load) * 0.16 * rnd() * (1.2 - hi)); q.rate = deg; }
          if (q.age < 260) { // degrees since the valve opened: blow-down, then the piston's push
            const a = q.age, front = (1 - Math.exp(-a / car.edge)) * Math.exp(-a / car.blow), push = a < 220 ? Math.sin((Math.PI * a) / 220) * 0.16 : 0; q.head.put(q.amp * (front - 0.24 * Math.exp(-(((a - car.blow * 3.1) / 24) ** 2)) + push)); q.age += deg;
          } else q.head.put(0);
          const v = q.head.get(q.d); if (q.bank) ex1 += v; else ex0 += v;
          let b = phase - q.ivo; if (b < 0) b += 720; if (b < 235) inn -= Math.sin((Math.PI * b) / 235) * q.g;
        }
        // crackle on the overrun: unburnt mixture lights up in the hot pipes
        over = load < 0.08 && S.rpm > car.redline * 0.36 ? Math.min(1, over + 3 / sr) : 0; if (lastLoad > 0.5 && load < 0.3) popT = 0.9; lastLoad = load; popT = Math.max(0, popT - 1 / sr); if (over && rnd() > 1 - (car.crackle * (0.4 + popT * 2.2) * 26) / sr) popEnv = 0.35 + 0.65 * Math.abs(rnd()); pop = popEnv * rnd(); popEnv *= 1 - 260 / sr; if (rnd() > 0) ex0 += pop * 2.4; else ex1 += pop * 2.4;
        // pipes: a delay line per bank with a damped, inverted reflection; the two banks share the silencer
        const wet = car.reflect; for (let b = 0; b < 2; b++) { const B = banks[b], x = b ? ex1 : ex0, r = B.damp(B.line.get(B.L * 2), 0.42); B.line.put(x - r * wet); B.out = B.line.get(B.L) - r * wet * 0.4; }
        const xo = car.cross, b0 = banks[0].out + banks[1].out * xo, b1 = banks[1].out + banks[0].out * xo, bright = clamp(car.bright * (0.16 + 0.62 * load + 0.5 * hi * load), 0.05, 0.95);
        const m0 = banks[0].a(b0, bright) + banks[0].tail(b0) * car.tailGain + banks[0].tail2(b0) * car.tailGain * 0.7 * (0.3 + hi), m1 = banks[1].a(b1, bright) + banks[1].tail(b1) * car.tailGain + banks[1].tail2(b1) * car.tailGain * 0.7 * (0.3 + hi);
        // intake: pulses and rushing air through the plenum's own notes
        const w = rnd(), air = noiseA(w, 0.35) - noiseB(w, 0.02); let iv = 0; const drive = inn * (0.05 + 0.5 * load) + air * (0.02 + 0.2 * load * hi) * (1 + 0.4 * inn); for (let r = 0; r < intakeR.length; r++) iv += intakeR[r](drive) * car.intake[r][2]; iv *= car.intakeGain * (0.25 + 0.75 * load) * (0.35 + 0.9 * hi);
        // chains, gears, turbines
        whine.p = (whine.p + (S.rpm / 60) * car.mech / sr) % 1; whine.q = (whine.q + (S.rpm / 60) * car.mech * 1.618 / sr) % 1; const mech = (Math.sin(TAU * whine.p) * 0.5 + Math.sin(TAU * whine.q) * 0.25) * 0.012 * (0.3 + hi) + hush(w, 0.6) * 0.006 * (0.4 + hi); let tb = 0; if (car.turbo) { const f = 900 + 7600 * S.boost; whine.t = (whine.t + f / sr) % 1; tb = Math.sin(TAU * whine.t) * 0.02 * S.boost * S.boost + air * 0.1 * S.boost * load; }
        let l = m0 + iv * 0.9 + mech + tb, r = m1 + iv * 0.9 + mech + tb; l = l - dcL(l, 28 / sr * TAU); r = r - dcR(r, 28 / sr * TAU);
        // a small hard room
        let e = 0; for (const q of room) { const v = q.f(q.l.get(q.t), 0.35); q.l.put((l + r) * 0.24 + v * 0.42); e += v; } l += e * 0.16; r += e * 0.13; void roll; void airL; void airR;
        const g = car.gain * (0.8 + 0.4 * load + (car.lift || 0) * hi) * S.vol; L[i] = Math.tanh(l * g * 1.25) * 0.86; R[i] = Math.tanh(r * g * 1.25) * 0.86;
      }
    },
  };
}
