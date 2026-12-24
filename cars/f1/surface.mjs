// McLaren F1: the outer skin (right half, y >= 0). One description of the body (outline, shoulder, crown, tumblehome)
// is sampled by every sheet, so neighbouring panels meet exactly. Lines: curves.mjs.
import { splineSheet } from '../lib/surf.mjs';
import { poly2 } from '../lib/sdf.mjs';
import { curve } from '../r8/surface.mjs';
import { P, S } from './curves.mjs';

export { curve };
export const lerp = (a, b, t) => a + (b - a) * t, mix = (p, q, t) => p.map((v, k) => lerp(v, q[k], t)), cl = (t) => Math.max(0, Math.min(1, t)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const f1 = (L) => { const c = curve(L); return (x) => c(x)[1]; };
const front = curve(P.outline.slice(0, 9), 1), rearO = curve(P.outline.slice(17), 1);
export const halfW = f1([[-350, 880], [-150, 905], [0, 910], [400, 908], [900, 902], [1400, 900], [1900, 903], [2350, 908], [2700, 910], [2900, 908], [3000, 903], [3080, 884], [3150, 850]]);
export const noseX = (y) => front(y)[0], tailX = (y) => rearO(y)[0];
const inside = poly2([...P.outline, [3310, -400], [-965, -400]]);
// ---- front: crown height, shoulder
const zc = f1([[-965, 380], [-850, 396], [-770, 422], [-650, 470], [-500, 527], [-400, 566], [-300, 606], [-200, 645], [-130, 668], [0, 700], [260, 740]]), zw = f1([[-965, 380], [-850, 396], [-770, 426], [-650, 482], [-520, 556], [-406, 622], [-288, 682], [-161, 717], [-20, 733], [110, 737], [240, 733], [400, 738]]);
const zs = (x) => lerp(300, 560, sm(-820, -240, x)), Rf = (x) => lerp(118, 108, sm(-800, -300, x)), nf = (x) => lerp(2, 2.5, sm(-800, -300, x)) - 0.42 * sm(-60, 270, x);
export function zFront(x, y) { const c = zc(x), w = zw(x), h = lerp(c, w, sm(150, 640, y)), d = Math.max(0, -inside(x, y)), R = Rf(x), b = zs(x), n = nf(x), u = Math.min(1, d / R); return b + (h - b) * Math.pow(1 - Math.pow(1 - u, n), 1 / n); }
const tuck = (z, k = 57) => (z < 430 ? k * ((430 - z) / 307) ** 2 : 0);
// ---- middle and rear: belt line, shoulder
export const belt = (() => { const y = f1([[250, 700], [505, 694], [700, 706], [865, 710], [1200, 714], [1500, 712], [1800, 698], [2000, 668], [2140, 640], [2300, 612], [2500, 590], [2800, 575], [3100, 566], [3290, 558]]), z = f1([[250, 724], [505, 751], [700, 757], [865, 764], [1200, 786], [1500, 808], [1800, 838], [2000, 862], [2140, 884], [2300, 887], [2500, 887], [2800, 885], [3000, 883], [3100, 880], [3200, 874], [3290, 861]]); return (x) => [x, y(x), z(x)]; })();
const hsh = f1([[250, 731], [505, 744], [865, 752], [1200, 768], [1500, 788], [1800, 814], [2000, 834], [2200, 852], [2500, 864], [2800, 864], [3000, 858], [3100, 846], [3240, 834]]), Rs = f1([[250, 108], [500, 138], [900, 158], [2000, 165], [3000, 168]]), Hs = f1([[250, 175], [900, 178], [2000, 170], [3000, 170]]);
export function yBody(x, z) { const W = halfW(x), h = hsh(x), H = Hs(x), R = Rs(x), b = h - H; if (z <= b) return W - tuck(z, lerp(57, 34, sm(200, 900, x)) + 26 * sm(2400, 3000, x)); const u = Math.min(1, (z - b) / H); return W - R + R * Math.pow(1 - Math.pow(u, 2.4), 1 / 2.4); }
export const creaseZ = f1(S.crease), lowerZ = f1(S.lower), recess = f1([[150, 74], [520, 74], [800, 62], [1200, 40], [1600, 21], [2000, 9], [2300, 2.5], [2600, 0], [3300, 0]]), rec2 = f1([[150, 66], [700, 60], [900, 40], [1050, 12], [1130, 3], [1600, 0], [3300, 0]]);
// ---- roof
const zr = f1([[700, 1004], [855, 1062], [1000, 1090], [1150, 1116], [1290, 1135], [1420, 1141], [1540, 1136], [1700, 1118], [1800, 1101], [1950, 1080], [2100, 1055], [2250, 1024], [2400, 984], [2540, 942], [2620, 919], [2690, 902], [2760, 893], [2850, 889]]);
export const railIn = (() => { const y = f1([[262, 684], [400, 636], [550, 580], [700, 526], [830, 482], [900, 477], [1100, 490], [1300, 497], [1500, 499], [1700, 505], [1900, 517], [2100, 530], [2300, 543], [2490, 556]]), z = f1([[262, 733], [400, 803], [550, 890], [700, 972], [830, 1032], [900, 1049], [1100, 1070], [1300, 1076], [1500, 1070], [1700, 1050], [1900, 1016], [2100, 973], [2300, 930], [2490, 895]]); return (x) => [x, y(x), z(x)]; })();
export const zRoof = (x, y) => { const c = zr(x), xi = Math.min(2490, Math.max(830, x)), q = railIn(xi), e = x > 2490 ? 887 : q[2]; return c - (c - e) * Math.pow(Math.min(1.1, y / q[1]), 1.65); };
// upper edge of the side glass, then its apex and the haunch behind it
export const glassTop = (() => { const y = f1([[494, 692], [600, 654], [800, 584], [1000, 542], [1250, 527], [1490, 527], [1650, 533], [1800, 550], [2000, 594], [2132, 638]]), z = f1([[494, 755], [600, 833], [800, 962], [1000, 1032], [1250, 1054], [1490, 1050], [1650, 1034], [1800, 1009], [2000, 948], [2132, 890]]); return (x) => [x, y(x), z(x)]; })();
export const railOut = (x) => (x < 494 ? belt(x) : x > 2134 ? belt(x) : glassTop(x));
const zDeck = (() => { const c = f1([[2480, 961], [2540, 942], [2620, 919], [2690, 902], [2760, 893], [2850, 889], [3000, 888], [3200, 881], [3310, 862]]); return (x, y) => { const e = belt(Math.max(2490, x))[2]; return lerp(c(x), e, Math.pow(Math.min(1, y / belt(Math.max(2490, x))[1]), x < 2690 ? 1.6 : 2)); }; })();

const sheet = (rows, tag, { creaseRow, creaseCol, tol = 2, rowTol, colTol, sigma = 1, step } = {}) => splineSheet(rows, { tag, creaseRow, creaseCol, step, ironing: { tol, rowTol, colTol, sigma } });
const GX = (z) => lerp(1190, gapX(Math.max(249, Math.min(724, z)))[0] + 26, sm(262, 420, z));
const gapX = curve(S.doorGap.slice(0, 5).map(([x, z]) => [x, z]), 1);
export const JOINT = [[3310, 0, 862], [3300, 400, 861], [3290, 500, 860], [3280, 600, 856], [3262, 680, 848], [3240, 750, 832], [3200, 805, 804], [3150, 850, 772], [3080, 885, 728], [3000, 903, 684], [2950, 906, 660]];

export const SHEETS = {
  // ---- whole front: a fan of lines from the screen base over the wing shoulder and down the wall; the lid and wings,
  // the bumper and the panel behind the wheel are cut from it along the real joints
  front() {
    const Ey = [0, 130, 260, 380, 490, 590, 675, 745, 800, 838, 866, 884], Ex = [-255, -150, -40, 80, 200, 330], sb = curve(P.screenBase, 1), zb = curve([[0, 192], [130, 191], [260, 180], [330, 156], [400, 118], [480, 106], [580, 102], [884, 103]]);
    const E = [...Ey.map((y) => [noseX(y), y]), ...Ex.map((x) => [x, halfW(x)])], By = [0, 95, 185, 272, 350, 420, 478, 524, 560, 588, 610, 626, 640, 650, 659, 667, 676, 684], An = [90, 64, 45, 30, 17, 7, 0], N = E.length;
    const nrm = E.map((e, k) => { if (k === 0) return [-1, 0]; const y = e[1]; if (k < Ey.length) { const p = front(y - 5), q = front(Math.min(884, y + 5)), l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; } return [0, 1]; });
    const rows = E.map((e, k) => {
      const B = k === N - 1 ? [304, 692] : sb(By[k]), L = [], at = (f) => [lerp(e[0], B[0], f), lerp(e[1], B[1], f)], depth = (d) => { let lo = 0, hi = 1; for (let q = 0; q < 40; q++) { const m = (lo + hi) / 2, p = at(m); if (-inside(p[0], p[1]) < d) lo = m; else hi = m; } return (lo + hi) / 2; }, n = nf(e[0]), R = Rf(e[0]), f0 = depth(R);
      for (const t of [1, 0.8, 0.6, 0.4, 0.2]) { const [x, y] = at(lerp(f0, 1, t)); L.push([x, y, zFront(x, y)]); }
      for (const g of An) { const u = 1 - Math.cos((g * Math.PI) / 180) ** (2 / n), [x, y] = at(depth(u * R)), z = g === 0 ? zs(e[0]) : zFront(x, y), dx = k > 12 ? Math.max(0, GX(z) - 330) * Math.pow((k - 12) / (N - 13), 1.5) : 0; L.push([x + dx, y, z]); }
      const z0 = zs(e[0]), z1 = k < Ey.length ? zb(e[1])[1] : lerp(103, 126, (k - Ey.length + 1) / Ex.length), s = sm(700, 884, e[1]) * (k < 12 ? 1 : 1);
      for (const r of [0.12, 0.32, 0.56, 0.78, 0.93, 1]) { const z = lerp(z0, z1, r), tn = 66 * Math.pow(Math.max(0, 288 - z) / 175, 1.7), ts = tuck(z, 40), d = lerp(tn, ts, s) + (r === 1 ? 4 : 0), dx = k > 12 ? (Math.max(330, GX(z)) - 330) * Math.pow((k - 12) / (N - 13), 1.5) : 0; L.push([e[0] - nrm[k][0] * d + dx, Math.max(0, e[1] - nrm[k][1] * d), z]); }
      const q = L[L.length - 1]; L.push([q[0] - nrm[k][0] * 46, Math.max(0, q[1] - nrm[k][1] * 46), q[2] - 3]); return L;
    });
    return sheet(rows, 'front', { tol: 1.2, creaseCol: { 17: 7 } });
  },
  // ---- side: door, quarter and haunch; the recess behind the front wheel fades out towards the rear one
  side() {
    const X = [160, 330, 520, 700, 880, 1060, 1240, 1420, 1600, 1780, 1960, 2120, 2260, 2420, 2580, 2740, 2880], rows = [];
    const cols = X.map((x) => col(x)); // last two columns run down to the bumper joint
    const je = (z) => { const j = curve(JOINT.map(([x, y, zz]) => [x, y, zz]), 2)(z); return j; };
    const tl = [belt(3290), [3284, 580, 857], je(846), je(826), je(790), je(740), je(715), [2960, 905, 590], [2950, 896, 460], [2950, 868, 300], [2950, 838, 200], [2950, 816, 128]];
    const b = cols[cols.length - 1], mid = (k, t) => { const p = mix(b[k], tl[k], t); if (k === 0) return belt(p[0]); if (k <= 5) { const z = p[2] + (k < 3 ? 2 : 7) * 4 * t * (1 - t); return [p[0], Math.max(p[1], 0) + 14 * 4 * t * (1 - t) * (k > 1 ? 1 : 0.3), z]; } return p; };
    cols.push(tl.map((_, k) => mid(k, 0.4)), tl.map((_, k) => mid(k, 0.75)), tl);
    for (let r = 0; r < tl.length; r++) rows.push(cols.map((c) => c[r]));
    return sheet(rows, 'side', { creaseRow: { 5: 5, 6: 7, 8: 10 }, tol: 3, rowTol: { 5: 0.8, 6: 0.8, 8: 1 }, colTol: { 0: 0.4, 1: 0.5, 2: 1.2, 19: 0.5 } });
  },
  // ---- windscreen pillar, cant rail and C-pillar in one strip
  rail() {
    const X = [262, 330, 400, 494, 600, 700, 830, 950, 1100, 1300, 1500, 1700, 1900, 2040, 2100, 2134, 2170, 2240, 2340, 2490];
    return sheet([0, 0.3, 0.6, 0.85, 1].map((t) => X.map((x) => { const a = railIn(x), b = railOut(x), m = mix(a, b, t), w = Math.hypot(b[1] - a[1], b[2] - a[2]), k = Math.min(1, w / 70) * 4 * t * (1 - t), e = x > 2100 ? 1 - sm(2060, 2300, x) : 1; return [m[0], m[1] + 5 * k * e, m[2] + 5 * k * e]; })), 'rail', { tol: 1.5 });
  },
  // ---- roof, central spine and rear screens
  roof() {
    const Yf = [0, 0.18, 0.36, 0.55, 0.75, 0.9, 1], t = [0, 0.06, 0.14, 0.23, 0.33, 0.43, 0.53, 0.63, 0.73, 0.83, 0.92, 1], tail = curve([...P.screenTail.slice(0, 4), [2490, 556]], 1);
    return sheet(Yf.map((f) => t.map((k) => { const x = lerp(lerp(855, 830, f ** 3), tail(f * 556)[0], k), y = railIn(Math.min(2490, x))[1] * f; return [x, y, f === 1 ? railIn(x)[2] : zRoof(x, y)]; })), 'roof', { tol: 1.2 });
  },
  // ---- tail deck with the lip
  deck() {
    const tail = curve([...P.screenTail.slice(0, 4), [2490, 556], [2484, 591]], 1), Yf = [0, 0.2, 0.42, 0.64, 0.84, 1], t = [0, 0.1, 0.22, 0.36, 0.52, 0.68, 0.82, 0.92, 1];
    return sheet(Yf.map((f) => t.map((k) => { const x0 = tail(f * 591)[0], x1 = lerp(3310, 3290, f ** 2), x = lerp(x0, x1, k), B = belt(Math.max(2484, x)), y = B[1] * f; return [x, y, f === 1 ? B[2] : zDeck(x, y)]; })), 'deck', { tol: 1 });
  },
  // ---- rear bumper: columns centre → arch, rows joint → underside
  bumper() {
    const C = JOINT, dn = curve([[0, 0, 0], ...[[862, 0], [840, -5], [800, -8], [700, -7], [620, -3], [585, 14], [530, 20], [420, 16], [320, 4], [262, -34], [240, -64]].map(([z, d]) => [1000 - z, d])].slice(1)), Z = [830, 790, 700, 622, 575, 510, 420, 320, 268, 240];
    const nr = C.map((c, k) => { const a = C[Math.max(0, k - 1)], b = C[Math.min(C.length - 1, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return k === 0 ? [1, 0] : [dy / l, -dx / l]; });
    const rows = [C.map((c) => c.slice()), ...Z.map((z) => C.map((c, k) => { const zz = Math.min(z, lerp(c[2], z, 1) > c[2] - 10 ? c[2] - (862 - z) * 0.4 : z), w = 1 - 0.75 * sm(780, 900, c[1]), d = dn(1000 - Math.max(238, zz))[1] * w, tk = (zz < 420 ? 34 * ((420 - zz) / 180) ** 1.7 : 0) * sm(500, 850, c[1]), xe = k > 7 ? (420 - Math.min(420, Math.max(240, zz))) * 0.45 * sm(3150, 2960, c[0]) : 0; return [c[0] + nr[k][0] * (d - tk) + xe, Math.max(0, c[1] + nr[k][1] * (d - tk)), zz]; }))];
    return sheet(rows, 'bumper', { tol: 1 });
  },
  windscreen() {
    const s = [0, 0.14, 0.3, 0.47, 0.64, 0.82, 1], f = [0, 0.26, 0.52, 0.77, 0.92, 1], cz = f1([[-130, 668], [60, 748], [250, 826], [450, 908], [650, 985], [853, 1060]]);
    return sheet(f.map((q) => s.map((t) => { const x0 = lerp(-130, 853, t), e = railIn(lerp(262, 826, t)), p = lerp(2.6, 3, t); return [lerp(x0, e[0], q ** p), e[1] * q, lerp(cz(x0), e[2], q ** (p - 0.1))]; })), 'windscreen', { tol: 2 });
  },
  sideglass() {
    const X = [494, 560, 640, 760, 900, 1060, 1240, 1440, 1620, 1780, 1920, 2040, 2132];
    return sheet([0, 0.3, 0.65, 1].map((t) => X.map((x) => { const a = glassTop(x), b = belt(x), m = mix(a, [b[0], b[1] - 3, b[2] + 3], t), k = Math.min(1, (a[2] - b[2]) / 140) * 4 * t * (1 - t); return [x, m[1] + 15 * k, m[2] + 5 * k]; })), 'sideglass');
  },
};
// one station of the side: belt, shoulder, crease, recess, lower crease, sill
function col(x) {
  const B = belt(x), W = halfW(x), h = hsh(x), H = Hs(x), R = Rs(x), zk = creaseZ(x), zl = lowerZ(x), L = [B]; const yc = yBody(x, zk);
  const pts = []; pts.push([B[1], B[2]], [lerp(B[1], W - R, 0.6), lerp(B[2], h, 0.75)]); for (let k = 0; k <= 24; k++) { const a = (k / 24) * (Math.PI / 2), u = Math.cos(a) ** (2 / 2.4), v = Math.sin(a) ** (2 / 2.4); const z = h - H + H * u; if (z > zk) pts.push([W - R + R * v, z]); } if (pts[pts.length - 1][1] > zk) { if (h - H > zk) pts.push([W, h - H]); pts.push([yc, zk]); }
  const s = [0]; for (let k = 1; k < pts.length; k++) s.push(s[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); const T = s[s.length - 1], at = (f) => { let k = 0; while (k + 2 < s.length && s[k + 1] < f * T) k++; const t = (f * T - s[k]) / (s[k + 1] - s[k] || 1); return [x, lerp(pts[k][0], pts[k + 1][0], t), lerp(pts[k][1], pts[k + 1][1], t)]; };
  L.push(at(0.24), at(0.46), at(0.66), at(0.84), [x, yc, zk]); const d = recess(x), d2 = rec2(x), a = [x, yBody(x, zk - 12) - d, zk - 10 - d * 0.2], c = [x, yBody(x, zl) - d2 + 1.5 * sm(1050, 1200, x), zl]; L.push(a, [x, lerp(a[1], c[1], 0.5) - Math.min(4, d * 0.2) + (d < 3 ? 1 : 0), lerp(a[2], c[2], 0.5)], c, [x, yBody(x, lerp(zl, 128, 0.45)) - d2 * 0.4 - 3, lerp(zl, 128, 0.45)], [x, yBody(x, 170), 170], [x, yBody(x, 128), 128]); return L;
}
// make neighbouring sheets shade alike along a shared line: average their normals over a strip of width w
export function blendNormals(A, B, castA, castB, w = 60) {
  const fix = (G, C) => { const o = G.n.slice(); for (let v = 0; v < G.p.length / 3; v++) { const q = [G.p[v * 3], G.p[v * 3 + 1], G.p[v * 3 + 2]], h = C.near(q); if (h.d > w) continue; const s = 1 - h.d / w, k = 0.5 * s * s * (3 - 2 * s) * (1 - sm(3060, 3180, q[0])); let l = 0; const n = [0, 1, 2].map((c) => { const t = G.n[v * 3 + c] * (1 - k) + h.n[c] * k; l += t * t; return t; }); l = Math.sqrt(l); for (let c = 0; c < 3; c++) o[v * 3 + c] = n[c] / l; } return o; }, a = fix(A, castB), b = fix(B, castA); A.n = a; B.n = b;
}
