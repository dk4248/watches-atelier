import { engineMath } from './engine-math.js';
import { rotaryOf } from './rotary-math.js';

// Longitudinal vehicle model: engine torque curve, clutch, gearbox, road load. It runs in real time and
// gives honest rpm, speed and gear; the page shows the mechanism slowed down by `slow`, with every shaft
// slowed by the same factor so all ratios stay true.

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), RPM = Math.PI / 30;

export function createSim(engine, drive) {
  const m = engine.rotary ? rotaryOf(engine) : engineMath(engine), G = Object.keys(drive.ratios).filter((k) => k !== 'R'), top = G.length, prim = drive.primary ?? drive.counter?.zb / drive.counter?.za ?? 1;
  const rw = drive.rolling / (2 * Math.PI), Ie = drive.inertia ?? 0.24;
  const s = {
    mode: 'idle', rpm: engine.idle, throttle: 0, pedal: 0, brake: 0, gear: 0, next: 0, clutch: 0, v: 0, a: 0, km: 0, shift: 0, shiftFrom: 0, shiftTo: 0, torque: 0, power: 0, load: 0,
    slow: 60, crank: 0, input: 0, output: 0, wheel: 0, steer: 0, pitch: 0, roll: 0, vvtIn: 0, vvtEx: 0, grip: 0, boost: 0, boost2: 0, seq: 0, t: 0, phase: 'idle', limiter: false,
  };
  const ratio = (g) => (g > 0 ? drive.ratios[G[g - 1]] : g < 0 ? -drive.ratios.R : 0) * prim * drive.final;
  // engine speed the wheels ask for in gear g
  const wheelRpm = (g) => (s.v / rw) * Math.abs(ratio(g)) / RPM;
  let hold = 0, cyc = 0, want = 0;
  const launchRpm = drive.launch ?? engine.redline * 0.5, show = drive.shiftShow || 2.2, peakT = Math.max(...engine.torque.map((q) => q[1])), eff = drive.eff ?? 0.9, gripA = drive.gripA ?? 9.6;

  // --- driver: an endless demonstration run (idle, launch, pull through the gears, cruise, brake)
  function driver(dt) {
    cyc += dt;
    if (s.mode === 'idle') { s.phase = 'idle'; s.pedal = 0; s.brake = s.v > 0 ? 0.5 : 0; want = s.v < 0.5 ? 0 : s.gear; return; }
    if (s.mode === 'rev') { s.phase = 'rev'; want = 0; s.brake = s.v > 0 ? 0.5 : 0; return; }
    if (s.mode === 'manual') { s.phase = 'manual'; return; }
    switch (s.phase) {
      case 'launch': s.pedal = clamp(s.pedal + dt * 5, 0, 1); s.brake = 0; if (want < 1) want = 1; if (s.gear === top || s.v > drive.vmax / 3.6 * 0.86) { s.phase = 'cruise'; cyc = 0; } break;
      case 'cruise': s.pedal += (0.24 - s.pedal) * Math.min(1, dt * 2); if (cyc > 7) { s.phase = 'brake'; cyc = 0; } break;
      case 'brake': s.pedal = 0; s.brake = 0.62; if (s.v < 3) { s.phase = 'stand'; cyc = 0; } break;
      case 'stand': s.brake = 0.4; want = s.v < 0.05 && cyc > 2.6 ? 1 : 0; s.pedal = cyc > 3 && s.gear === 1 ? 0.5 : 0; if (s.v < 0.05 && cyc > 4) { s.phase = 'launch'; cyc = 0; } break;
      default: s.phase = 'stand'; cyc = 2;
    }
  }
  function box(dt) {
    if (s.shift > 0) { // a change is running: 0..1
      s.shift += dt / Math.max(0.05, (drive.shiftTime || 0.2) * show);
      if (s.shift >= 1) { s.shift = 0; s.gear = s.shiftTo; hold = 0.35; }
      return;
    }
    hold = Math.max(0, hold - dt);
    let g = want;
    if (s.mode === 'drive' && s.gear > 0 && s.phase !== 'stand' && !hold) {
      const up = drive.shiftUp ?? engine.redline * 0.97, r = wheelRpm(s.gear); g = s.gear;
      if (s.phase === 'launch' && r > up && s.gear < top) g = s.gear + 1;
      else if (s.phase === 'cruise' && s.gear < top && wheelRpm(s.gear + 1) > engine.idle * 2.4) g = s.gear + 1;
      else if (s.phase === 'brake' && s.gear > 1 && r < (drive.shiftDown ?? engine.redline * 0.42)) g = s.gear - 1;
      want = g;
    }
    if (g !== s.gear && !hold) { s.shiftFrom = s.gear; s.shiftTo = g; s.shift = 1e-4; }
  }

  function step(dt) {
    s.t += dt; driver(dt); box(dt);
    // The page draws a gear change `show` times longer than it lasts, so the sleeves can be followed by eye.
    // The car itself changes gear in the real time: q runs through the change at true speed.
    const q = Math.min(1, s.shift * show), busy = s.shift > 0 && q < 1, up = s.shiftTo > s.shiftFrom;
    const g = s.shift > 0 ? (q < 0.5 ? s.shiftFrom : s.shiftTo) : s.gear, R = Math.abs(ratio(g)), wr = wheelRpm(g), seamless = drive.type !== 'two-shaft' && !drive.manual;
    // clutch: open in neutral, during a change (a dual clutch swaps without a gap) and while the car waits to set off
    const ready = s.phase === 'stand', launching = g !== 0 && wr < launchRpm * 0.98 && s.phase === 'launch' && g === 1, crawl = g !== 0 && !launching && wr < engine.idle * 1.35;
    const cut = (t) => (t < 0.25 ? 1 - t * 4 : t > 0.75 ? (t - 0.75) * 4 : 0);
    let target = g === 0 || ready ? 0 : 1, seen; if (busy && !seamless) target = cut(q); else if (crawl) target = Math.min(target, s.pedal > 0.05 ? 0.55 : 0);
    s.grip += clamp(target - s.grip, -dt * 30, dt * (crawl ? 1.4 : launching ? 6 : 30));
    seen = s.shift > 0 && !seamless ? cut(s.shift) : launching ? Math.min(s.grip, 0.35 + (0.6 * wr) / launchRpm) : s.grip; s.clutch += clamp(seen - s.clutch, -dt * 14, dt * 12);
    // engine torque: throttle map, idle control, limiter
    let thr = s.pedal; if (busy && !seamless) thr = up ? 0 : 0.55; // blip on the way down
    if (ready && s.pedal > 0) thr = clamp((launchRpm - s.rpm) / 500, 0, 0.8); // the revs wait at launch speed
    const idle = clamp((engine.idle - s.rpm) / 260, 0, 0.35); s.limiter = s.rpm > engine.limiter; if (s.limiter) thr = 0; s.throttle += clamp(Math.max(thr, idle) - s.throttle, -dt * (busy ? 40 : 12), dt * (busy || s.phase === 'launch' ? 30 : 9));
    const drag = (engine.friction ?? 0.15) * peakT * (0.6 + s.rpm / engine.redline), T = m.torque(s.rpm) * s.throttle - drag * (1 - s.throttle * 0.8);
    s.torque = Math.max(0, m.torque(s.rpm) * s.throttle); s.power = (s.torque * s.rpm * RPM) / 1000; s.load = s.throttle;
    // clutch torque and wheel force
    let F = 0, we = s.rpm * RPM; const wi = (s.v / rw) * R;
    if (g !== 0 && s.grip > 0.02) {
      if (s.grip > 0.97 && Math.abs(we - wi) < 9) { // locked: engine and car move as one
        const M = drive.mass + (Ie * R * R) / (rw * rw); F = (T * R * eff) / rw; const res = road(); let acc = (F - res) / M; acc = clamp(acc, -12, gripA); s.v = Math.max(0, s.v + acc * dt); s.a += (acc - s.a) * Math.min(1, dt * 9); we = (s.v / rw) * R; s.rpm = Math.max(engine.idle * 0.6, we / RPM); advance(dt, R); return;
      }
      // setting off, the clutch slips just enough to keep the tyres at their limit
      const cap = Math.min((drive.clutchTorque ?? 1.35 * peakT) * s.grip, launching ? Math.min((gripA * drive.mass * rw) / (R * eff), m.torque(s.rpm) + (s.rpm - launchRpm) * 0.35) : Infinity), Tc = clamp((we - wi) * 40, -cap, cap); we += ((T - Tc) / Ie) * dt; F = (Tc * R * eff) / rw;
    } else we += (T / Ie) * dt;
    const acc = clamp((F - road()) / drive.mass, -12, gripA); s.v = Math.max(0, s.v + acc * dt); s.a += (acc - s.a) * Math.min(1, dt * 9); s.rpm = clamp(we / RPM, engine.idle * 0.55, engine.limiter + 80); advance(dt, R);
  }
  const road = () => (s.v > 0.02 ? 0.5 * 1.2 * drive.cd * drive.area * s.v * s.v + 0.013 * drive.mass * 9.81 : 0) + s.brake * drive.mass * 9.4 * (s.v > 0.02 ? 1 : 0);
  const launchSlip = (we, wi) => we - wi > 12;
  function advance(dt, R) {
    const k = (dt * 180) / Math.PI / s.slow, we = s.rpm * RPM; s.crank += we * k; s.out = s.v / rw; s.wheel += s.out * k; s.output += s.out * drive.final * k;
    // gearbox input: with the engine when the clutch grips, else with the gear that is in
    const wi = R ? (s.v / rw) * R : we * 0.0; s.inputW = s.grip > 0.9 && !launchSlip(we, wi) ? we : R ? wi + (we - wi) * s.grip * 0.2 : (s.inputW || 0) * Math.max(0, 1 - dt * 1.2); s.input += s.inputW * k;
    s.km = s.v * 3.6; const l = clamp(s.rpm / engine.redline, 0, 1); s.vvtIn += ((engine.vvt?.in ?? 0) * clamp(1.5 - Math.abs(l - 0.45) * 2.6, 0, 1) * (s.throttle > 0.05 ? 1 : 0.15) - s.vvtIn) * Math.min(1, dt * 5); s.vvtEx += ((engine.vvt?.ex ?? 0) * clamp(1.2 - l * 1.5, 0, 1) * (s.throttle > 0.05 ? 1 : 0.1) - s.vvtEx) * Math.min(1, dt * 5);
    if (engine.turbo === 'sequential') { // one turbo from low speed; the second is spun up early, then joins (with a short dip) and shares the work
      const q = engine.seq, r = s.rpm, load = s.throttle; if (!s.join && r > q.join && load > 0.4) { s.join = true; s.dip = 1; } else if (s.join && (r < q.leave || load < 0.15)) s.join = false; s.dip = Math.max(0, (s.dip || 0) - dt * 2.6);
      const spool = clamp((r - 900) / (q.full - 900), 0, 1) * load, pre = clamp((r - q.pre) / (q.join - q.pre), 0, 1) * load * 0.6, to = (k, v, up) => { s[k] += (v - s[k]) * Math.min(1, dt * (v > s[k] ? up : 6)); }; to('boost', spool * (1 - 0.2 * s.dip), 3.4); to('boost2', s.join ? spool : pre, 5); to('seq', s.join ? 1 : 0, 9);
    } else if (engine.turbo) { const tg = clamp((s.rpm - 900) / 1100, 0, 1) * s.throttle; s.boost += (tg - s.boost) * Math.min(1, dt * (tg > s.boost ? 3.2 : 6)); }
    s.pitch += (clamp(-s.a * 0.075, -0.75, 0.75) - s.pitch) * Math.min(1, dt * 5);
  }
  return {
    s, m, ratio, top, G, get want() { return want; },
    step(dt) { dt = Math.min(dt, 0.1); const n = Math.max(1, Math.ceil(dt / 0.004)); for (let k = 0; k < n; k++) step(dt / n); return s; },
    setMode(mode) { if (mode === s.mode) return; s.mode = mode; s.phase = mode === 'drive' ? 'stand' : mode; cyc = 3; if (mode !== 'drive') want = mode === 'manual' ? s.gear : 0; },
    shift(d) { if (s.shift > 0) return; if (s.mode !== 'manual') { s.mode = 'manual'; s.phase = 'manual'; want = s.gear; } want = clamp(want + d, 0, top); if (want > 0 && d < 0 && wheelRpm(want) > engine.limiter) want -= d; },
    setPedal(p) { s.pedal = clamp(p, 0, 1); },
  };
}
