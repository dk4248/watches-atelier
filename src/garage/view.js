import * as THREE from 'three';

// Camera for the garage. A pose is { t: [x, y, z] target in vehicle coordinates, az, el (degrees), d, fov }.
// az 0 looks at the car's left side with the nose to the left; positive turns towards the nose.
const D = Math.PI / 180, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, k) => a + (b - a) * k;
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function createRig(camera, controls) {
  const cur = { t: [1300, 0, 550], az: 38, el: 9, d: 7000, fov: 30 };
  const tw = { on: false, t: 0, dur: 1, a: null, b: null, ease };
  const put = (p) => {
    const a = p.az * D, e = p.el * D, c = Math.cos(e), T = controls.target.set(p.t[0], p.t[2], -p.t[1]); camera.fov = p.fov; camera.near = clamp(p.d / 60, 4, 80); camera.far = 60000; camera.updateProjectionMatrix();
    camera.position.set(T.x - Math.sin(a) * c * p.d, T.y + Math.sin(e) * p.d, T.z + Math.cos(a) * c * p.d); camera.up.set(0, 1, 0); camera.lookAt(T); Object.assign(cur, { ...p, t: p.t.slice() });
  };
  const read = () => { const T = controls.target, v = new THREE.Vector3().subVectors(camera.position, T), d = v.length() || 1; return { t: [T.x, -T.z, T.y], az: Math.atan2(-v.x, v.z) / D, el: Math.asin(clamp(v.y / d, -1, 1)) / D, d, fov: camera.fov }; };
  const mix = (a, b, k) => { let da = (b.az - a.az) % 360; if (da > 180) da -= 360; if (da < -180) da += 360; return { t: [0, 1, 2].map((i) => lerp(a.t[i], b.t[i], k)), az: a.az + da * k, el: lerp(a.el, b.el, k), d: Math.exp(lerp(Math.log(a.d), Math.log(b.d), k)), fov: lerp(a.fov, b.fov, k) }; };
  // distance at which a box fits the frame, leaving margins (fractions of the half-width / half-height)
  function fit(box, az, el, fov, mh = 0.82, mv = 0.72, aspect = camera.aspect) {
    const a = az * D, e = el * D, f = [-Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)], r = [Math.cos(a), -Math.sin(a), 0], u = [f[1] * r[2] - f[2] * r[1], f[2] * r[0] - f[0] * r[2], f[0] * r[1] - f[1] * r[0]].map((v) => v), tv = Math.tan((fov * D) / 2), th = tv * aspect, c = [0, 1, 2].map((i) => (box.min[i] + box.max[i]) / 2); let d = 0;
    for (let k = 0; k < 8; k++) { const q = [k & 1 ? box.max[0] : box.min[0], k & 2 ? box.max[1] : box.min[1], k & 4 ? box.max[2] : box.min[2]].map((v, i) => v - c[i]), X = Math.abs(q[0] * r[0] + q[1] * r[1]), Y = Math.abs(q[0] * u[0] + q[1] * u[1] + q[2] * u[2]), Z = q[0] * f[0] + q[1] * f[1] + q[2] * f[2]; d = Math.max(d, X / (th * mh) + Z, Y / (tv * mv) + Z); }
    return { t: c, az, el, d, fov };
  }
  return {
    cur, put, read, mix, fit,
    to(p, dur = 1.4, e = ease) { tw.a = read(); tw.b = p; tw.t = 0; tw.dur = dur; tw.ease = e; tw.on = true; },
    goal() { return tw.on ? { ...tw.b, t: tw.b.t.slice() } : read(); },
    stop() { tw.on = false; },
    // slide the camera and whatever flight it is on by a vector in vehicle coordinates
    shift(x, y, z) { controls.target.x += x; controls.target.y += z; controls.target.z -= y; camera.position.x += x; camera.position.y += z; camera.position.z -= y; if (tw.on) for (const p of [tw.a, tw.b]) p.t = [p.t[0] + x, p.t[1] + y, p.t[2] + z]; }, get busy() { return tw.on; },
    update(dt) { if (!tw.on) return false; tw.t += dt; const k = tw.ease(Math.min(1, tw.t / tw.dur)); put(mix(tw.a, tw.b, k)); if (tw.t >= tw.dur) tw.on = false; return true; },
  };
}

// periodic monotone spline through keys (no overshoot, smooth across the loop seam)
export function channel(T, V, P) {
  const n = T.length, h = (i) => (i === n - 1 ? T[0] + P : T[i + 1]) - T[i], dl = (i) => (V[(i + 1) % n] - V[i]) / h(i), m = [];
  for (let i = 0; i < n; i++) { const p = (i + n - 1) % n, a = dl(p), b = dl(i), x = h(p), y = h(i); m[i] = a * b <= 0 ? 0 : (3 * (x + y)) / ((2 * y + x) / a + (y + 2 * x) / b); }
  return (t) => { t = ((t % P) + P) % P; let i = n - 1; while (i > 0 && t < T[i]) i--; const H = h(i), u = (t - T[i]) / H, a = u * u, b = a * u; return (2 * b - 3 * a + 1) * V[i] + (b - 2 * a + u) * H * m[i] + (-2 * b + 3 * a) * V[(i + 1) % n] + (b - a) * H * m[(i + 1) % n]; };
}

// The wallpaper show: exterior → X-ray → engine cutaway → close-ups → exploded engine → gearbox → exterior.
export function buildShow(car, rig, aspect) {
  const c = car, B = c.box, E = c.engineBox, G = c.gearBox, wide = aspect > 1.2, f = (b, az, el, mh, mv, fov = 26) => rig.fit(b, az, el, fov, mh, mv, aspect), at = (t, az, el, d, fov = 26) => ({ t, az, el, d, fov });
  const ex = { min: [E.min[0] - 560, E.min[1] - 420, E.min[2] - 380], max: [E.max[0] + 420, E.max[1] + 420, E.max[2] + 900] };
  const s0 = { shell: 0, chassis: 0, driveline: 0, engine: 0, ghost: 0, exEng: 0, cut: false, mode: 'idle', slow: 60, labels: false, cap: null };
  const X = { ...s0, shell: 1, ghost: 1, mode: 'drive', cut: true, labels: true }, N = { ...X, ghost: 0, chassis: 1, driveline: 1, labels: false };
  const K = [
    { t: 0, p: f(B, 54, 6, 0.8, 0.62), s: s0 }, { t: 9, p: f(B, 20, 5, 0.86, 0.66), s: s0 }, { t: 18, p: f(B, -46, 8, 0.8, 0.62), s: s0 }, { t: 26, p: f(B, 4, 15, 0.84, 0.66), s: { ...s0, mode: 'drive' } },
    { t: 31, p: f(B, 16, 14, 0.8, 0.64), s: X }, { t: 41, p: f(B, 30, 11, 0.84, 0.7), s: X }, { t: 48, p: f(E, c.rear ? -30 : 34, 13, 0.7, 0.62), s: { ...N, cap: 'block' } }, { t: 56, p: at(c.pistons, 5, 9, c.closeD || 1150), s: { ...N, cap: 'pistons', slow: 90 } },
    { t: 65, p: at(c.valves, -8, 18, (c.closeD || 1150) * 0.56), s: { ...N, cap: 'cam-l-ex', slow: 120 } }, { t: 74, p: at(c.timing, c.rear ? -62 : 64, 12, (c.closeD || 1150) * 0.98), s: { ...N, cap: 'timing-chains', slow: 90 } },
    { t: 82, p: f(E, 38, 14, 0.62, 0.56), s: { ...N, cap: null } }, { t: 90, p: f(ex, 34, 13, wide ? 0.5 : 0.9, 0.8), s: { ...N, exEng: 1, labels: true } }, { t: 104, p: f(ex, 14, 11, wide ? 0.5 : 0.9, 0.8), s: { ...N, exEng: 1, labels: true } },
    { t: 112, p: f(E, 22, 12, 0.6, 0.56), s: N }, { t: 121, p: f(G, 12, 14, 0.66, 0.56), s: { ...N, driveline: 0, cap: c.gearCap || 'gears', slow: 60 } }, { t: 130, p: f(G, -10, 18, 0.7, 0.6), s: { ...N, driveline: 0, cap: c.diffCap || 'final-drive' } },
    { t: 138, p: f(B, 22, 13, 0.82, 0.66), s: { ...X, labels: false } }, { t: 145, p: f(B, 40, 8, 0.8, 0.64), s: s0 },
  ];
  for (const [t, o] of Object.entries(c.show || {})) { const k = K.find((q) => q.t === Number(t)); if (k) { if (o.p) k.p = at(...o.p); if (o.s) k.s = { ...k.s, ...o.s }; } } // a car may point the close-ups at its own parts
  const P = 154, T = K.map((k) => k.t), ch = (fn) => channel(T, K.map(fn), P), C = { x: ch((k) => k.p.t[0]), y: ch((k) => k.p.t[1]), z: ch((k) => k.p.t[2]), az: ch((k) => k.p.az), el: ch((k) => k.p.el), d: ch((k) => Math.log(k.p.d)), fov: ch((k) => k.p.fov) };
  const S = ['shell', 'chassis', 'driveline', 'engine', 'ghost', 'exEng'], sm = (t) => t * t * (3 - 2 * t);
  return {
    period: P,
    at(t) {
      const q = ((t % P) + P) % P; let i = K.length - 1; while (i > 0 && q < K[i].t) i--; const a = K[i], b = K[(i + 1) % K.length], h = ((i + 1 === K.length ? P : b.t) - a.t), u = (q - a.t) / h, out = {};
      for (const n of S) { const v = a.s[n], w = b.s[n]; out[n] = v === w ? v : v + (w - v) * sm(clamp((u - 0.35) / 0.6, 0, 1)); }
      const late = u > 0.6; out.cut = late ? b.s.cut : a.s.cut; out.mode = late ? b.s.mode : a.s.mode; out.slow = Math.exp(lerp(Math.log(a.s.slow), Math.log(b.s.slow), sm(u))); out.labels = a.s.labels && b.s.labels; const near = u < 0.42 ? a : u > 0.72 ? b : null; out.cap = near?.s.cap || null;
      return { pose: { t: [C.x(q), C.y(q), C.z(q)], az: C.az(q), el: C.el(q), d: Math.exp(C.d(q)), fov: C.fov(q) }, s: out };
    },
  };
}
