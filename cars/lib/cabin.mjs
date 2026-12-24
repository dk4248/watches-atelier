// Cabin furniture shared by the cars: soft lofts, bucket seats, steering wheels, pedals, mirror, belts.
import { DEG, Geo, M4, TAU, box, cylX, extrude, lerp, merge, polarX, poly, revolve, rod, smooth, sphere, spline, sweep, v3 } from './geo.mjs';
import * as S from './sdf.mjs';
import { Cage, subdivide, thicken } from './surf.mjs';
import { Caster } from './bodykit.mjs';

// smooth surface through sections (arrays of points). crease: { row index: sharpness } along the sections' direction
export function loft(sections, { level = 3, crease = {}, creaseAcross = {}, closed = false, face = null } = {}) {
  const c = new Cage({ weld: 0.05 }), R = closed ? sections.map((s) => s.concat([s[0]])) : sections; c.grid(R, { tag: 'l', creaseCol: crease, creaseRow: creaseAcross, flip: false });
  const g = subdivide(c, level), o = new Geo(g.p, g.i, g.n);
  if (face) { let s = 0; for (let k = 0; k < o.p.length; k += 3) { const f = typeof face === 'function' ? face([o.p[k], o.p[k + 1], o.p[k + 2]]) : face; s += o.n[k] * f[0] + o.n[k + 1] * f[1] + o.n[k + 2] * f[2]; } return s < 0 ? o.flip() : o; }
  return o;
}
// stitched seam: small dashes following a surface under a guide polyline
export function stitches(g, pts, { gap = 5, len = 3.4, r = 0.55, lift = 0.3, dir = null } = {}) {
  const c = new Caster(g), P = [], path = spline(pts, Math.max(8, pts.length * 12)); let acc = 0, last = null; const on = path.map((p) => { const h = dir ? c.hit(v3.mad(p, dir, -200), dir) : c.near(p); return h ? v3.mad(h.p, h.n, lift) : null; }).filter(Boolean);
  for (let k = 1; k < on.length; k++) { const a = on[k - 1], b = on[k], L = v3.dist(a, b), d = v3.norm(v3.sub(b, a)); let t = last ?? 0; while (t < L) { P.push(rod(v3.mad(a, d, t), v3.mad(a, d, Math.min(L, t + len)), r, { seg: 6 })); t += gap; } last = t - L; acc += L; } void acc; return merge(P);
}

// Bucket seat about its H-point: x rearward, y right, z up. style numbers in mm / degrees
export function seat(o = {}) {
  const q = { w: 330, bol: 62, back: 24, h: 600, cushion: 500, head: true, headW: 250, headH: 170, headZ: 700, wing: 50, lumbar: 10, shell: true, grooves: 4, ...o };
  const hw = q.w / 2, C = [-190, 0, -72];
  const cushion = S.smin(26, S.box([C[0], 0, C[2]], [q.cushion, q.w + 26, 104], 44), S.capsule([-205 - q.cushion * 0.42, 0, -50], [-205 - q.cushion * 0.42, 0.1, -50], 52), ...[-1, 1].map((s) => S.capsule([-190 - q.cushion * 0.44, s * (hw + 34), -34], [30, s * (hw + 44), -6], q.bol * 0.92, q.bol * 1.05)));
  const B = M4.mul(M4.t(48, 0, -44), M4.ry(q.back * DEG));
  const backL = S.smin(26, S.box([6, 0, q.h * 0.5 + 20], [104, q.w + 20, q.h + 40], 44), ...[-1, 1].flatMap((s) => [S.capsule([-34, s * (hw + 40), 86], [-26, s * (hw + 46), q.h * 0.62], q.bol * 1.02, q.bol * 0.86), S.capsule([-26, s * (hw + 46), q.h * 0.62], [2, s * (hw + 6), q.h * 0.96], q.bol * 0.86, q.wing)]), S.sphere([-34, 0, 150], 46 + q.lumbar));
  const back = S.xf(backL, B), head = q.head ? S.xf(S.smin(10, S.box([-6, 0, q.headZ], [96, q.headW, q.headH], 46)), B) : null;
  const gr = Array.from({ length: q.grooves }, (_, k) => S.xf(S.box([-50, 0, 120 + k * (q.h * 0.62 / q.grooves)], [40, q.w - 60, 5], 2.4), B)), gc = Array.from({ length: Math.max(0, q.grooves - 1) }, (_, k) => S.box([-60 - k * 92, 0, -20], [5, q.w - 60, 40], 2.4));
  const cut = S.union(...gr, ...gc, ...[-1, 1].map((s) => S.xf(S.box([-56, s * (hw - 12), q.h * 0.48], [40, 4.5, q.h * 0.86], 2), B)), ...[-1, 1].map((s) => S.box([-190, s * (hw - 10), -18], [q.cushion * 0.92, 4.5, 34], 2)));
  const body = S.smin(18, cushion, back), f = S.ssub(4, body, cut);
  const g = S.mesh(f, { min: [-560, -hw - 130, -150], max: [420, hw + 130, 620], h: 6.5, err: 0.35, crease: 60, name: 'seat' });
  const hg = head ? S.mesh(head, { min: [150, -q.headW / 2 - 20, 480], max: [430, q.headW / 2 + 20, 790], h: 5.5, err: 0.3, crease: 60, name: 'headrest' }) : null;
  const shell = q.shell ? S.mesh(S.sub(S.smin(16, S.xf(S.box([44, 0, q.h * 0.49], [96, q.w + 120, q.h * 0.98], 40), B), S.box([-160, 0, -112], [560, q.w + 130, 70], 30)), S.offset(body, -6)), { min: [-480, -hw - 90, -170], max: [440, hw + 90, 620], h: 7, err: 0.4, name: 'seat shell' }) : null;
  const inP = (p) => { const e = B.elements; return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], p[1], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]]; };
  const seams = merge(...[-1, 1].flatMap((s) => [stitches(g, [[-60, s * (hw + 26), 110], [-58, s * (hw + 30), q.h * 0.5], [-30, s * (hw - 6), q.h * 0.94]].map(inP), { gap: 7, len: 4.6, r: 0.9 }), stitches(g, [[-400, s * (hw + 22), 20], [-200, s * (hw + 28), 24], [-10, s * (hw + 28), 40]], { gap: 7, len: 4.6, r: 0.9 })]));
  return { body: g, head: hg, shell, seams, post: q.head && q.posts ? merge(...[-1, 1].map((s) => rod(inP([-2, s * 52, q.h - 10]), inP([-2, s * 52, q.headZ - 40]), 7))) : null, at: inP };
}
// three-point belt for a seat at H-point p, side s (+1 = right of the car)
export function belt(p, s, { top = [330, 40, 640], w = 46 } = {}) {
  const P = (a) => [p[0] + a[0], p[1] + a[1] * s, p[2] + a[2]], ribbon = (pts, up) => sweep(spline(pts.map(P), 40), 1, { profile: poly.rect(w, 1.6), up });
  return merge(ribbon([[top[0], 250, top[2]], [250, 236, 560], [150, 190, 480], [20, 60, 320], [-40, -70, 150], [-20, -210, 30], [10, -235, -40]], [0, 1, 0]));
}

// Steering wheel in its own frame: +X towards the driver, +Y right, +Z up. rim(t) follows angle t (0 = right, 90 = top)
export function rimPath({ R, flat = 0, n = 160, a0 = 0, a1 = 360, squash = 1 }) {
  const out = []; for (let k = 0; k <= n; k++) { const a = lerp(a0, a1, k / n) * DEG; let y = R * Math.cos(a), z = R * Math.sin(a) * squash; if (flat) { const lim = -(R - flat), kk = 16, h = kk - Math.abs(z - lim); z = Math.max(z, lim) + (h > 0 ? (h * h) / (4 * kk) : 0); } out.push([0, y, z]); } return out;
}
export const rimSeg = (o, rx, ry, a0, a1, scale = null) => { const p = rimPath({ ...o, a0, a1, n: Math.max(12, Math.round(Math.abs(a1 - a0) / 3)) }); return sweep(p, 1, { profile: poly.circle(1, 22).map(([a, b]) => [a * ry, b * rx]), up: v3.norm(p[0]), scale: scale || (() => 1), closed: Math.abs(a1 - a0) >= 359.9 }); };
export const plateX = (outline, t, { bevel = 1.5, holes = [], seg = 3 } = {}) => extrude(outline, t, { bevel, bevelSeg: seg, holes }).apply(M4.mul(M4.rz(Math.PI / 2), M4.rx(Math.PI / 2))); // (y, z) drawing, thickness towards +X
export const wheelFrame = (c, tilt) => M4.mul(M4.t(...c), M4.ry(-tilt * DEG)); // +X leans up by tilt

// knurled rotary knob along +X
export const knob = (r, h, { grip = 28, cap = 0.8 } = {}) => merge(revolve([[0, 0], [0, r], [h - 1.5, r], [h, r - 1.5], [h, 0]], 48), polarX(box(h * 0.45, r, 0, h * 0.7, 1.2, 1.4, 0.2), grip), revolve([[h, 0], [h, r * cap], [h + 0.6, r * cap - 1], [h + 0.6, 0]], 40));
export function pedals({ x, y, z, w = 62, gap = 74, h = 150, organ = true, tilt = 34 }) {
  const M = (k) => M4.mul(M4.t(x, y + k * gap, z), M4.ry(-tilt * DEG)), pad = (wd, ht) => merge(box(0, 0, ht / 2, 10, wd, ht, 4), ...Array.from({ length: Math.floor(ht / 24) }, (_, k) => box(6, 0, 16 + k * 24, 4, wd - 14, 7, 2)));
  void organ; return { pads: merge(pad(w, h).apply(M(0)), pad(w * 0.72, h + 24).apply(M(1.12))), arms: merge(box(-22, 0, h * 0.4, 34, 16, h * 0.9, 4).apply(M(0)), box(-22, 0, h * 0.4, 34, 14, h, 4).apply(M(1.12))), rest: pad(w * 1.05, h + 60).apply(M4.mul(M4.t(x + 30, y - gap * 2.0, z + 6), M4.ry(-46 * DEG))) };
}
export function mirror(p, { w = 230, h = 62 } = {}) { const f = M4.mul(M4.t(...p), M4.rz(0.12), M4.ry(0.1)); return { body: S.mesh(S.xf(S.smin(8, S.box([-12, 0, 0], [30, w, h], 14)), f), { min: [p[0] - 40, p[1] - w / 2 - 20, p[2] - h], max: [p[0] + 40, p[1] + w / 2 + 20, p[2] + h], h: 3 }), glass: extrude(poly.rect(w - 14, h - 14, 14, 6), 1.5).apply(M4.mul(f, M4.t(3, 0, 0), M4.rz(Math.PI / 2), M4.rx(Math.PI / 2))), stem: rod(p, [p[0] - 70, p[1], p[2] + 62], 7) }; }
// flat picture with uv (screens, dials): centre c, right and up directions, size w × h
export function screen(c, right, up, w, h) { const r = v3.norm(right), u = v3.norm(up), n = v3.cross(r, u), q = (a, b) => v3.add(c, v3.add(v3.mul(r, a * w / 2), v3.mul(u, b * h / 2))); const P = [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)]; return { geo: new Geo(P.flat(), [0, 1, 2, 0, 2, 3], [...n, ...n, ...n, ...n]), uv: Float32Array.from([0, 0, 1, 0, 1, 1, 0, 1]), n }; }
export { M4, thicken, smooth, sphere, TAU, cylX, lerp, box };
