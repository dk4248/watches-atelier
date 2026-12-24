// Lexus LFA body: skin cut into its real panels, glazing, lamps, grilles, wing, mirrors, aero parts.
import { Geo, M4, box, cylX, extrude, lerp, merge, poly, revolve, rod, spline, sweep, symY, v3, torusX, sphere, filletPath, TAU, DEG } from '../lib/geo.mjs';
import * as S from '../lib/sdf.mjs';
import { byTag, edgeDist, offsetSurf, outline, panel, pick, sdAnd, sdNot, sdOff, sdOr, subdivide, trim, boundary, flange, thicken, Cage } from '../lib/surf.mjs';
import { Caster, archLiner, backing, edgeBead, seat, wireGrille, hingePillars } from '../lib/bodykit.mjs';
import { lfaCage, lfaGreenhouse } from './surface.mjs';
// drops the triangles of a bead that stray from its outline (ends that run on past a corner)
const near = (g, f, d) => { const ok = (k) => f(g.p[k * 3], g.p[k * 3 + 1], g.p[k * 3 + 2]) < d, I = []; for (let t = 0; t < g.i.length; t += 3) if (ok(g.i[t]) && ok(g.i[t + 1]) && ok(g.i[t + 2])) I.push(g.i[t], g.i[t + 1], g.i[t + 2]); return new Geo(g.p, Uint32Array.from(I), g.n); };

const rnd = poly.round;
// ---- outlines (from the official 3-view and plan photo) -------------------------------------------
const DOOR = rnd([[762, 1100], [762, 852], [738, 800], [727, 740], [722, 611], [724, 520], [730, 420], [742, 330], [757, 265], [775, 222], [1000, 224], [1200, 228], [1350, 232], [1470, 236], [1560, 244], [1650, 268], [1720, 300], [1790, 351], [1869, 451], [1949, 591], [2009, 731], [2027, 810], [2030, 860], [2019, 900], [2019, 1100]], [0, 0, 0, 0, 0, 0, 0, 0, 0, 26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
const HOOD_REAR = [[552, 626], [572, 606], [545, 560], [500, 480], [460, 400], [430, 300], [415, 200], [408, 100], [406, 0]];
const HOOD = [[-787, -60], [-787, 0], [-779, 150], [-752, 292], [-724, 390], [-694, 407], [-632, 425], [-522, 458], [-390, 497], [-228, 536], [-50, 572], [140, 590], [300, 612], [400, 625], [480, 636], [525, 637], ...HOOD_REAR, [406, -60]];
const COWL = [[380, -60], ...HOOD_REAR.slice().reverse(), [585, 600], [662, 684], [900, 690], [900, -60]];
const VENT = rnd([[-78, 236], [-86, 250], [-28, 326], [2, 352], [44, 369], [122, 379], [226, 386], [240, 376], [206, 288], [184, 266], [160, 260]], [6, 6, 20, 30, 40, 40, 8, 8, 12, 12, 20]);
const LAMP = rnd([[412, 577], [500, 583], [600, 588], [650, 581], [700, 577], [745, 583], [771, 592], [776, 606], [768, 645], [752, 682], [734, 712], [712, 738], [694, 746], [682, 731], [660, 716], [600, 690], [555, 665], [500, 632], [450, 604]], 6);
const INTAKE = rnd([[0, 352], [250, 355], [434, 361], [447, 343], [470, 287], [482, 235], [479, 208], [463, 194], [430, 187], [0, 186], [-434, 187], [-463, 194], [-479, 208], [-482, 235], [-470, 287], [-447, 343], [-434, 361], [-250, 355]], 5);
const SIDEIN = rnd([[797, 489], [624, 450], [596, 422], [612, 392], [700, 270], [742, 224], [778, 211], [789, 232], [796, 320], [799, 420]], [5, 14, 16, 16, 24, 18, 8, 12, 0, 0]);
const SLOT = [[-388, 634], [-375, 607], [-200, 612.5], [0, 616], [200, 612.5], [375, 607], [388, 634], [200, 639], [0, 642], [-200, 639]];
const BUMP_F = [[0, 616], [200, 612.5], [343, 607], [336, 583], [352, 571], [412, 575], [500, 581], [600, 586], [650, 579], [700, 575], [745, 581], [782, 597], [1000, 650], [1000, -50], [-10, -50], [-10, 616]];
const BUMP_S = [[-1100, -50], [-1100, 760], [-600, 660], [-562, 597], [-450, 606], [-350, 615], [-230, 625], [-230, -50]];
const SPLIT_REAR = [[2860, -50], [2860, 587], [2905, 590], [3240, 602], [3420, 604], [4000, 604], [4000, -50]];
const SILL = [[300, -50], [300, 219], [1400, 219.5], [1929, 553], [2100, 559], [2420, 571], [2420, -50]];
const SIDE_INTAKE = rnd([[1600, 232], [1700, 214], [1748, 228], [1850, 307], [1985, 420], [2060, 483], [2074, 508], [2058, 526], [2016, 531], [1880, 528]], [0, 20, 20, 0, 0, 12, 12, 12, 0, 0]);
const MARKER = rnd([[-541, 500], [-528, 547], [-402, 558], [-373, 546], [-386, 529], [-408, 521], [-524, 500]], [8, 10, 10, 7, 7, 10, 8]);
const MESH_R = rnd([[492, 789], [640, 787], [768, 783], [812, 768], [829, 747], [832, 700], [830, 470], [760, 477], [700, 483], [658, 499], [622, 530], [592, 572], [545, 667]], [10, 0, 10, 14, 10, 0, 14, 0, 10, 20, 20, 20, 0]);
const TAIL_R = [[452, 868], [464, 886], [560, 889], [1000, 905], [1000, 690], [838, 752], [817, 773], [771, 788], [640, 792], [484, 796], [457, 848]];
const TAIL_S = [[2938, 863], [2956, 874], [3500, 905], [3500, 700], [3228, 748], [3214, 773], [3190, 794], [3150, 807], [2990, 844], [2945, 856]];
const LOWER_AP = rnd([[-300, 412], [0, 412], [330, 409], [680, 404], [722, 388], [742, 340], [756, 236], [640, 205], [0, 150], [-300, 150]], [0, 0, 0, 20, 20, 10, 10, 0, 0, 0]);
const PLATE = rnd([[-300, 607], [330, 607], [317, 720], [300, 798], [-300, 798]], [0, 6, 0, 16, 0]);
const FUEL = rnd([[2152, 731], [2392, 734], [2392, 866], [2152, 863]], 36);
const both = (o, plane) => outline(o, plane);

const ARCH_F = { cx: 9, cz: 333, r: 384 }, ARCH_R = { cx: 2615, cz: 333, r: 385 };
const archCut = (a) => (x, y, z) => (z < a.cz ? Math.abs(x - a.cx) : Math.hypot(x - a.cx, z - a.cz)) - a.r;

export function buildBody(sc, { level = 4 } = {}) {
  hingePillars(sc, { x0: 729, x1: 780, y: 772, z0: 262, z1: 780 });
  const full = subdivide(lfaCage().mirrored(), level), gh = subdivide(lfaGreenhouse().mirrored(), level);
  const half = (g, s) => pick(g, (t) => { const i = g.i, p = g.p; return (p[i[t * 3] * 3 + 1] + p[i[t * 3 + 1] * 3 + 1] + p[i[t * 3 + 2] * 3 + 1]) * s > -1e-6; });
  const front = byTag(full, 'front'), side = byTag(full, 'side'), deck = byTag(full, 'deck'), rear = byTag(full, 'rear');
  const mask = byTag(full, 'front', 'side'), sd = byTag(full, 'side', 'deck'), tail = byTag(full, 'side', 'rear');
  const notArch = sdAnd(sdNot(archCut(ARCH_F)), sdNot(archCut(ARCH_R)));
  const A = (f) => sdNot(archCut(f));

  const doorS = both(DOOR, 'side'), hood = both(HOOD, 'top'), cowl = both(COWL, 'top'), vent = both(VENT, 'top'), lamp = both(LAMP, 'front'), slot = outline(SLOT.map(([y, z]) => [y, z]), 'front', { half: 0 });
  const onFront = (f) => (x, y, z) => (x > -300 ? 500 : f(x, y, z)), onTop = (f) => (x, y, z) => (z < 480 ? 500 : f(x, y, z));
  const intake = onFront(both(INTAKE, 'front')), sideIn = onFront(both(SIDEIN, 'front')), slotF = onFront(slot);
  const bumper = sdAnd(both(BUMP_F, 'front'), both(BUMP_S, 'side')), marker = both(MARKER, 'side');
  const sillS = both(SILL, 'side'), intakeS = sdAnd(both(SIDE_INTAKE, 'side'), sdNot(sdOff(doorS, 3))), rb = both(SPLIT_REAR, 'side');
  const meshR = (x, y, z) => (x < 3150 ? 500 : both(MESH_R, 'front')(x, y, z)), tailLamp = (x, y, z) => (x < 2900 ? 500 : Math.max(both(TAIL_R, 'front')(x, y, z), both(TAIL_S, 'side')(x, y, z)));
  const lowAp = (x, y, z) => (x < 3150 ? 500 : both(LOWER_AP, 'front')(x, y, z));

  const paint = (id, name, desc, geo, extra = {}) => sc.part(id, { name, cat: 'body', desc, ...extra }).add(geo, 'paint');
  const opt = { gap: 3.8, r: 1.6, depth: 13 };

  // ---- front bumper
  {
    let g = panel(mask, sdAnd(bumper, A(ARCH_F), sdNot(sdOff(intake, 4)), sdNot(sdOff(sideIn, 2)), sdNot(sdOff(marker, 0.5)), sdNot(sdOff(slotF, 0))), { ...opt, r: 2.4, depth: 18 });
    paint('front-bumper', 'Front bumper', 'Moulded front fascia. Its mouth feeds the oil coolers and brakes; the outer intakes cool the front brakes.', g, { explode: [-620, 0, 0, 0], facts: { Material: 'RIM plastic', 'Lower intake': '960 × 175 mm' } });
  }
  // ---- bonnet
  {
    const g = panel(front, sdAnd(onTop(hood), sdNot(sdOff(onTop(vent), 1))), { ...opt, depth: 16 });
    paint('hood', 'Bonnet', 'Carbon-fibre bonnet, hinged at the windscreen. The two vents let hot air from the exhaust manifolds escape.', g, { explode: [-150, 0, 760, 0.1], facts: { Material: 'CFRP sandwich' } });
  }
  // ---- fenders, doors, sills, quarters (per side)
  for (const s of [1, -1]) {
    const L = s > 0 ? 'right' : 'left', id = s > 0 ? 'r' : 'l', ex = (x, y, z, d) => [x, y * s, z, d], m = half(mask, s), sdh = half(sd, s), sh = half(side, s), th = half(tail, s);
    const fender = sdAnd(sdNot(bumper), sdNot(onTop(hood)), sdNot(sdOff(lamp, 0.4)), sdNot(onTop(cowl)), sdNot(slotF), both([[-1200, -50], [-1200, 1200], [762, 1200], ...DOOR.filter(([x, z]) => x < 776 && z < 1000 && z > 219).map(([x, z]) => [x, z]), [775, 219], [300, 219], [300, -50]], 'side'), A(ARCH_F));
    paint(`fender-${id}`, `Front fender, ${L}`, 'Carbon-fibre wing. The crest runs from the A-pillar into the headlamp.', panel(m, fender, { ...opt, r: 1.8 }), { explode: ex(-260, 520, 120, 0.15) });
    paint(`door-${id}`, `Door, ${L}`, 'Long door with an aluminium frame and carbon-fibre skin. The channel along its shoulder feeds air to the scoop behind the window.', panel(sh, sdAnd(doorS, (x) => (x > 2100 ? 50 : -50)), opt), { explode: ex(0, 900, 0, 0.2) });
    paint(`sill-${id}`, `Side sill, ${L}`, 'Structural sill cover; its trailing edge forms the lower side intake.', panel(sh, sdAnd(sillS, sdNot(doorS), sdNot(sdOff(intakeS, 2)), notArch), { ...opt, r: 3 }), { explode: ex(0, 620, -60, 0.1) });
    let q = sdAnd(both([[1900, 553], [2100, 559], [2420, 571], [2600, 580], [2860, 588], [2905, 590], [3240, 602], [3300, 603], [3420, 604], [4200, 604], [4200, 1400], [1500, 1400], [1500, 545]], 'side'), sdNot(doorS), sdNot(sdOff(tailLamp, 1)), A(ARCH_R), sdNot(sdOff(meshR, 2)));
    if (s < 0) q = sdAnd(q, sdNot(both(FUEL, 'side')));
    paint(`quarter-${id}`, `Rear quarter, ${L}`, 'Rear haunch. Air entering under its leading blade cools the rear-mounted radiator.', panel(half(byTag(full, 'side', 'deck'), s), q, { ...opt, r: 1.8, depth: 16 }), { explode: ex(260, 620, 160, 0.15) });
    if (s < 0) sc.part('fuel-door', { name: 'Fuel filler door', cat: 'body', desc: 'Left side only; the same door hides the washer filler.', explode: [260, -760, 160, 0.15] }).add(panel(sh, both(FUEL, 'side'), { ...opt, depth: 6 }), 'paint');
    // wheel-arch liners
    sc.part(`liner-${id}`, { name: `Wheel-arch liners, ${L}`, cat: 'body', desc: 'Keep stones and spray out of the body.', label: false, explode: ex(0, 260, -40, 0.1) })
      .add(archLiner({ ...ARCH_F, r: ARCH_F.r + 8, y0: 560 * s, y1: 878 * s, a0: -31, a1: 211, flat: 128 }), 'underbody').add(archLiner({ ...ARCH_R, r: ARCH_R.r + 8, y0: 560 * s, y1: 862 * s, a0: -31, a1: 211, flat: 128 }), 'underbody');
    void th;
  }
  // ---- tail
  {
    const side2 = sdAnd(rb, A(ARCH_R), sdNot(sdOff(lowAp, 3)), sdNot(sdOff(meshR, 2)), (x, y, z) => 128 - z);
    paint('rear-bumper', 'Rear bumper', 'Rear fascia around the diffuser and the three exhaust outlets.', panel(tail, side2, { ...opt, r: 2.2, depth: 18 }), { explode: [620, 0, -40, 0] });
    const rec = (x, y, z) => (x < 3300 ? 500 : both(PLATE, 'front')(x, y, z));
    const pan = sdAnd(sdNot(rb), sdNot(sdOff(meshR, 2)), sdNot(sdOff(tailLamp, 1)), sdNot(rec), (x, y, z) => z - 913);
    paint('tail-panel', 'Tail panel', 'Carries the number plate, the Lexus emblem and the tail lamps.', panel(rear, pan, opt), { explode: [520, 0, 120, 0.05] });
  }

  // ---- greenhouse
  {
    const z = (n) => byTag(gh, n), ed = (g) => edgeDist(g);
    const glass = (id, name, g, mat, ex, desc, frit = 0) => {
      const p = sc.part(id, { name, cat: 'glass', desc, explode: ex }), f = ed(g), t = trim(g, f, { off: -3.2, hmin: 5, along: false });
      const lite = S.simplify(new Geo(t.p, t.i, t.n), 0.25, { normalsWeight: 0.4 });
      if (frit) { const inner = trim(g, f, { off: -frit, hmin: 5, along: false }), rim = trim(t, sdNot(sdOff(f, -frit)), { hmin: 5, along: false }); p.add(S.simplify(new Geo(inner.p, inner.i, inner.n), 0.25, { normalsWeight: 0.4 }), mat, { edge: 0 }).add(S.simplify(new Geo(rim.p, rim.i, rim.n), 0.2, { normalsWeight: 0.4 }), 'frit'); } else p.add(lite, mat, { edge: 0 });
      return p;
    };
    glass('windscreen', 'Windscreen', z('windscreen'), 'glass', [-260, 0, 620, 0.1], 'Laminated windscreen raked at 20 degrees, bonded to the carbon cabin.', 34);
    glass('hatch-glass', 'Rear hatch glass', z('hatch'), 'glassDark', [420, 0, 620, 0.1], 'Heated glass over the luggage bay; it lifts together with the tail panel.', 46);
    paint('roof', 'Roof', 'Carbon-fibre roof panel, part of the load-bearing cabin.', panel(z('roof'), sdOff(ed(z('roof')), 0), { gap: 2.4, r: 1.4, depth: 10 }), { explode: [60, 0, 820, 0.2], facts: { Material: 'CFRP' } });
    const rail = z('rail');
    paint('roof-rails', 'A-pillars and sails', 'Pillars and cant rails: woven on a circular loom in one seamless carbon tube.', panel(rail, ed(rail), { gap: 2.4, r: 1.6, depth: 12 }), { explode: [60, 0, 560, 0.2] });
    const sg = z('sideglass'), qg = z('quarterglass');
    // door glass leans into its frame: split at the fixed front quarter light and the rear post
    const post = both([[1955, 860], [2045, 1130], [2100, 1130], [2100, 860]], 'side'), bar = both([[1166, 990], [1212, 1080], [1236, 1086], [1190, 990]], 'side');
    for (const s of [1, -1]) {
      const id = s > 0 ? 'r' : 'l', L = s > 0 ? 'right' : 'left', g = half(sg, s), f = edgeDist(g, { keep: (a, b) => Math.abs(a[1]) > 5 || Math.abs(b[1]) > 5 });
      const p = sc.part(`window-${id}`, { name: `Door glass, ${L}`, cat: 'glass', desc: 'Frameless-looking drop glass with a fixed quarter light ahead of the mirror.', explode: [0, 900 * s, 60, 0.2] });
      const vis = sdAnd(sdOff(f, 13), sdNot(post), sdNot(sdOff(bar, 1)));
      const pane = trim(g, vis, { hmin: 4, along: false }), fr = trim(trim(g, sdOff(f, 1.5), { hmin: 4, along: false }), sdNot(vis), { hmin: 4, along: false });
      p.add(offsetSurf(S.simplify(new Geo(pane.p, pane.i, pane.n), 0.2, { normalsWeight: 0.4 }), -5), 'glass', { edge: 0 }).add(thicken(offsetSurf(S.simplify(new Geo(fr.p, fr.i, fr.n), 0.2, { normalsWeight: 0.4 }), -1.5), 6), 'satinBlack');
      const q = half(qg, s), fq = trim(q, edgeDist(q), { off: -2, hmin: 5, along: false });
      sc.part(`quarter-glass-${id}`, { name: `Rear quarter glass, ${L}`, cat: 'glass', desc: 'Fixed glass between the door and the haunch.', label: false, explode: [120, 760 * s, 160, 0.2] }).add(offsetSurf(S.simplify(new Geo(fq.p, fq.i, fq.n), 0.25, { normalsWeight: 0.4 }), -2), 'glassDark', { edge: 0 });
    }
  }
  // ---- cowl under the screen
  {
    const g = trim(front, sdAnd(onTop(cowl)), { off: -1, hmin: 5 });
    sc.part('cowl', { name: 'Cowl and wiper', cat: 'body', desc: 'Black louvre panel feeding the cabin ventilation; the single wiper parks here.', explode: [-150, 0, 560, 0.1] }).add(offsetSurf(S.simplify(new Geo(g.p, g.i, g.n), 0.2, { normalsWeight: 0.5 }), -9), 'satinBlack');
  }
  buildDetails(sc, { full, front, side, rear, deck, gh, half, intake, sideIn, vent: onTop(vent), slotF, lamp, tailLamp, meshR, lowAp, marker, intakeS, doorS });
  return { full, gh };
}

// ---------------------------------------------------------------- lamps, grilles, wing, mirrors, badges
function buildDetails(sc, q) {
  const C = new Caster(q.full), fx = (y, z) => C.hit([-3000, y, z], [1, 0, 0]), rx = (y, z) => C.hit([6000, y, z], [-1, 0, 0]);
  const lite = (g, e = 0.2) => S.simplify(new Geo(g.p, g.i, g.n), e, { normalsWeight: 0.5 });
  const well = (surf, f, depth, r = 1.2) => { const t = trim(surf, f, { off: 0, hmin: 3 }), l = lite(t, 0.1), e = boundary(l); return flange(l, e, { r, depth }).flip(); }; // dark side wall of an opening
  // --- grilles
  const G = sc.part('grilles', { name: 'Grilles', cat: 'body', desc: 'Woven wire mesh over the intakes and vents.', explode: [-560, 0, 0, 0] });
  G.add(wireGrille(q.front, INTAKE, 'front', { du: 26, dv: 13.5, r: 1.15, depth: 34 }), 'mesh', { ao: false }).add(lite(backing(q.front, q.intake, 90, 20), 1), 'dark').add(well(q.front, q.intake, 86, 2), 'satinBlack');
  for (const s of [1, -1]) {
    const o = SIDEIN.map(([y, z]) => [y * s, z]), sf = q.half(q.front, s), vf = VENT.map(([x, y]) => [x, y * s]);
    G.add(wireGrille(sf, o, 'front', { du: 24, dv: 12.5, r: 1.1, depth: 20 }), 'mesh', { ao: false }).add(lite(backing(sf, q.sideIn, 70, 14), 1), 'dark').add(well(sf, q.sideIn, 66), 'satinBlack');
    sc.part('hood-vents', { name: 'Bonnet vents', cat: 'body', desc: 'Let heat from the exhaust manifolds out of the engine bay.', explode: [-150, 0, 840, 0.1] })
      .add(wireGrille(sf, vf, 'top', { du: 13, dv: 10, r: 0.9, depth: 9 }), 'mesh', { ao: false }).add(lite(backing(sf, q.vent, 40, 4), 1), 'dark').add(well(sf, q.vent, 38), 'satinBlack');
  }
  sc.part('hood-slot', { name: 'Bonnet slot', cat: 'body', desc: 'Air for the engine enters here, straight into the two air cleaners.', explode: [-520, 0, 40, 0] }).add(lite(backing(q.front, q.slotF, 40, 10), 1), 'dark').add(well(q.front, q.slotF, 40), 'satinBlack');
  // rear outlets: rows of stretched hexagons on a smooth panel set into the corner
  for (const s of [1, -1]) {
    const c = new Cage(); c.grid([
      [[3432, 470, 800], [3385, 590, 799], [3322, 720, 796], [3262, 806, 792], [3222, 842, 790]],
      [[3438, 500, 700], [3392, 610, 699], [3330, 730, 696], [3272, 814, 693], [3234, 852, 690]],
      [[3440, 560, 590], [3396, 650, 589], [3338, 750, 587], [3276, 822, 585], [3238, 858, 584]],
      [[3428, 620, 455], [3388, 692, 454], [3338, 764, 453], [3280, 826, 452], [3242, 860, 450]],
    ].map((r) => r.map(([x, y, z]) => [x, y * s, z])), { tag: 'm' });
    const rf = subdivide(c, 3), CR = new Caster(rf), oc = MESH_R.map(([y, z]) => [y * s, z]), d2 = S.poly2(oc), cells = [], W = 57, H = 24.5;
    const port = [[552, 712], [640, 716], [650, 628], [600, 624]].map(([y, z]) => [y * s, z]), pd = S.poly2(port);
    const hx = (w, h, dy = 0) => [[w / 2, dy], [w / 4 + 1, h / 2 + dy], [-w / 4 - 1, h / 2 + dy], [-w / 2, dy], [-w / 4 - 1, -h / 2 + dy], [w / 4 + 1, -h / 2 + dy]].reverse();
    for (let k = -1; k < 11; k++) for (let r = -1; r < 16; r++) {
      const y = s * (480 + k * W * 0.75), zc = 462 + r * H + (k % 2 ? H / 2 : 0); if (d2(y, zc) > 6 || pd(y, zc) < 14) continue;
      const h = CR.hit([6000, y, zc], [-1, 0, 0]); if (!h) continue;
      cells.push(extrude(poly.ccw(hx(W + 1.5, H + 1.5)), 15, { holes: [poly.ccw(hx(W - 6, H - 5.4, 1.4))], bevel: 1.1 }).apply(seat(v3.mad(h.p, h.n, -20), h.n)));
    }
    const P = sc.part('rear-outlets', { name: 'Radiator outlets', cat: 'body', desc: 'Hot air from the two rear-mounted radiators leaves through these honeycomb panels.', explode: [640, 0, 40, 0] });
    const h0 = CR.hit([6000, 610 * s, 670], [-1, 0, 0]), pm = seat(v3.mad(h0.p, h0.n, -12), h0.n), loc = (l, g) => l.map(([y, z]) => [(y - 610 * s) * -s * (s > 0 ? -1 : 1) * 1.12 * g, (z - 670) * g]);
    void loc; const fr = (g) => rnd(poly.ccw([[-48, 42], [50, 46], [44, -44], [-18, -46]].map(([a, b2]) => [a * s * g, b2 * g])), 5);
    P.add(cells, 'gloss', { edge: 0 }).add(extrude(fr(1), 26, { holes: [fr(0.78)], bevel: 2 }).apply(pm), 'gloss').add(extrude(fr(0.8), 3).apply(pm), 'dark').add(offsetSurf(rf, -46), 'dark').add(well(q.half(merge(q.rear, q.side), s), q.meshR, 40, 2), 'gloss');
  }
  // --- headlamps
  for (const s of [1, -1]) {
    const id = s > 0 ? 'r' : 'l', sf = q.half(q.front, s), p = sc.part(`headlamp-${id}`, { name: `Headlamp, ${s > 0 ? 'right' : 'left'}`, cat: 'lamps', desc: 'Bi-xenon projector behind a flush clear lens, with an LED position light along the top edge.', explode: [-420, 160 * s, 60, 0.05], facts: { 'Low / high beam': 'xenon, one projector' } });
    const lens = trim(sf, q.lamp, { off: -2.2, hmin: 3 });
    p.add(offsetSurf(lite(lens, 0.12), -0.8), 'lens', { edge: 0 }).add(edgeBead(lens, 1.6, { lift: -2 }), 'rubber', { ao: false });
    p.add(well(sf, sdOff(q.lamp, -3), 80, 1), 'satinBlack').add(lite(backing(sf, q.lamp, 84, -2), 0.6), 'satinBlack');
    // slim inner bezel following the opening, chrome along the outer edge
    p.add(offsetSurf(lite(trim(trim(sf, q.lamp, { off: -4, hmin: 3 }), sdNot(sdOff(q.lamp, -13)), { hmin: 3 }), 0.12), -13), 'satinBlack');
    const c0 = fx(672 * s, 640), at = v3.add(c0.p, [56, 0, 0]);
    const ax = M4.axisX(at, [-1, 0.06 * s, 0.02]);
    const R = (pr, seg = 64) => revolve(pr, seg).apply(ax);
    p.add([R([[-20, 62], [-4, 71], [6, 74], [9, 76], [6, 78.5], [-24, 78.5], [-24, 62]]), R([[-14, 41], [2, 47], [8, 49], [9, 51], [4, 52], [-16, 52], [-16, 41]])], 'chrome').add([R([[-24, 52], [-2, 53], [-14, 62], [-24, 62]]), R([[-40, 36], [-14, 41], [-14, 44], [-40, 44]])], 'gloss');
    p.add(sphere(44, [0, 0, 0], 48).scale(0.45, 0.9, 0.9).apply(ax), 'crystal').add(R([[-40, 0], [-40, 40], [-37, 40], [-26, 22], [-22, 0]]), 'darkSteel').add(R([[-66, 0], [-66, 74], [-24, 74], [-24, 40], [-40, 40], [-40, 0]]), 'plasticGrey');
    // stacked crystal modules towards the nose, each a ribbed glass block in a chrome frame
    for (const [y, w, zc, h] of [[589, 26, 634, 74], [552, 30, 626, 60], [516, 28, 617, 48], [484, 20, 609, 34]]) {
      const hit = fx(y * s, zc); if (!hit) continue; const x0 = hit.p[0] + 24, yaw = Math.atan2(hit.n[1], -hit.n[0]);
      const put = (g) => g.apply(M4.mul(M4.t(x0, y * s, zc), M4.rz(-yaw * 0.7), M4.rx(-0.12 * s)));
      p.add(put(box(20, 0, 0, 40, w, h, 5)), 'chrome').add(put(box(-3, 0, 0, 7, w - 7, h - 9, 2)), 'crystal', { edge: 0 });
      for (let k = 0; k < 6; k++) p.add(put(box(-6.5, 0, (k - 2.5) * ((h - 16) / 5), 1.6, w - 9, 2.2, 0.6)), 'chrome', { ao: false });
    }
    const led = []; for (let k = 0; k <= 26; k++) { const t = k / 26, y = lerp(748, 470, t), zc = lerp(655, 622, t); const h = fx(y * s, zc); if (h) led.push(v3.mad(h.p, h.n, -12)); }
    p.add(sweep(led, 2.2, { seg: 8 }), 'ledWhite', { ao: false });
    // side marker
    const mk = trim(q.half(q.side, s), q.marker, { off: -1.2, hmin: 2 });
    sc.part(`marker-${id}`, { name: 'Side marker', cat: 'lamps', desc: 'Amber side turn signal.', label: false, explode: [-620, 120 * s, 0, 0] }).add(thicken(offsetSurf(lite(mk, 0.1), 0.6), 5), 'lensAmber', { edge: 0 }).add(offsetSurf(lite(mk, 0.1), -9), 'chrome');
  }
  // --- tail lamps
  for (const s of [1, -1]) {
    const id = s > 0 ? 'r' : 'l', sf = q.half(merge(q.rear, q.side), s), p = sc.part(`taillamp-${id}`, { name: `Tail lamp, ${s > 0 ? 'right' : 'left'}`, cat: 'lamps', desc: 'LED tail lamp set under a small spoiler lip that trips the airflow.', explode: [600, 140 * s, 60, 0.05] });
    const lens = trim(sf, q.tailLamp, { off: -2, hmin: 3 }), l = lite(lens, 0.12);
    p.add(offsetSurf(l, -0.5), 'lensRed', { edge: 0 }).add(well(sf, sdOff(q.tailLamp, -2), 44, 1), 'gloss').add(lite(backing(sf, q.tailLamp, 46, -2), 0.5), 'gloss').add(near(edgeBead(lens, 1.4, { lift: -1.5 }), q.tailLamp, 4), 'rubber', { ao: false });
    const CR = new Caster(sf), dots = [], amb = [], N = 13;
    for (let r = 0; r < 3; r++) for (let k = 0; k < N; k++) { const y = lerp(486, 800, k / (N - 1)), zz = 868 - r * 22 - (r ? 0 : 0); if (r === 2 && k < 2) continue; const h = CR.hit([6000, y * s, zz], [-1, 0, 0]); if (h) (r === 2 && k > 6 ? amb : dots).push(revolve([[-5, 0], [-5, 7.5], [2, 9], [2, 8], [0, 0]], 16).apply(M4.axisX(v3.mad(h.p, h.n, -20), h.n))); }
    p.add(dots, 'ledRed', { ao: false }).add(amb, 'ledAmber', { ao: false });
  }
  // --- active rear wing, stowed: deck between the lamp brows
  {
    const N = 12, rows = [], y1 = 470;
    for (let k = 0; k <= N; k++) { const y = lerp(-y1, y1, k / N), t = Math.abs(y) / y1, xf = lerp(3176, 3076, t * t), xr = lerp(3472, 3396, Math.pow(t, 2.2)), zf = lerp(958, 955, t), zr = lerp(934, 920, t * t); rows.push([[xf, y, zf], [lerp(xf, xr, 0.33), y, lerp(zf, zr, 0.4)], [lerp(xf, xr, 0.7), y, lerp(zf, zr, 0.86) - 3], [xr - 16, y, zr + 1], [xr, y, zr + 6], [xr, y, zr - 3], [xr - 30, y, zr - 22], [lerp(xf, xr, 0.55), y, lerp(zf, zr, 0.6) - 34], [lerp(xf, xr, 0.12), y, zf - 26], [xf, y, zf - 9]]); }
    const c = new Cage({ weld: 0.1 }); const cl = rows.map((r) => r.concat([r[0]])); c.grid(cl, { tag: 'wing', creaseCol: { 0: 2, 4: 3, 5: 3, 9: 2 }, flip: true, core: [3280, 3280, 930] });
    for (const r of [rows[0], rows[N]]) { const id = r.map((a) => c.vid(a)); for (const [a, b, d, e] of [[0, 1, 8, 9], [1, 2, 7, 8], [2, 3, 6, 7], [3, 4, 5, 6]]) { c.F.push(r === rows[0] ? [id[a], id[b], id[d], id[e]] : [id[e], id[d], id[b], id[a]]); c.tag.push(0); } for (let k = 0; k < 10; k++) { const A = id[k], B = id[(k + 1) % 10]; c.S.set(A < B ? A * 67108864 + B : B * 67108864 + A, 2.5); } }
    const g = subdivide(c, 3); const w = new Geo(g.p, g.i, g.n); if (w.volume() < 0) { w.flipWinding(); for (let k = 0; k < w.n.length; k++) w.n[k] = -w.n[k]; }
    const p = sc.part('rear-wing', { name: 'Active rear wing', cat: 'body', desc: 'Rises above 80 km/h for downforce and folds flush into the tail when the car is slow.', explode: [420, 0, 420, 0.1], facts: { Deploys: 'above 80 km/h', Material: 'CFRP' } });
    p.node('wing', M4.t(3150, 0, 930)); p.add(w.at(-3150, 0, -930), 'paint', { node: 'wing' });
    const hm = trim(q.rear, (x, y, z) => (x < 3300 ? 500 : S.poly2(rnd([[-256, 894], [256, 894], [262, 903], [240, 908], [-240, 908], [-262, 903]], 3))(y, z)), { hmin: 2.5 });
    p.add(offsetSurf(lite(hm, 0.1), 1.2), 'lensRed', { edge: 0 }).add(offsetSurf(lite(hm, 0.1), 0.6), 'gloss');
    for (const y of [-330, 330]) p.add([box(3240, y, 880, 160, 22, 60, 4), rod([3210, y, 900], [3300, y, 912], 7), rod([3240, y, 900], [3330, y, 910], 7)], 'aluminium');
    p.add(box(3265, 0, 868, 250, 870, 6, 2), 'satinBlack');
  }
  // --- mirrors
  for (const s of [1, -1]) {
    const secs = [[838, 1112, 1214, 912, 1001], [872, 1100, 1232, 890, 1005], [915, 1104, 1249, 881, 1005], [958, 1128, 1266, 884, 998], [998, 1170, 1280, 898, 980], [1020, 1218, 1286, 914, 958]];
    const c = new Cage({ weld: 0.1 }), ring = (y, x0, x1, z0, z1) => { const w = x1 - x0, h = z1 - z0; return [[x0, y, z0 + h * 0.45], [x0 + w * 0.12, y, z0 + h * 0.8], [x0 + w * 0.42, y, z1], [x0 + w * 0.8, y, z1 - h * 0.03], [x1, y, z0 + h * 0.84], [x1, y, z0 + h * 0.5], [x1 - w * 0.03, y, z0 + h * 0.16], [x0 + w * 0.7, y, z0], [x0 + w * 0.34, y, z0 + h * 0.03], [x0 + w * 0.08, y, z0 + h * 0.18]]; };
    const R = secs.map((a) => ring(...a)); c.grid(R.map((r) => r.concat([r[0]])), { tag: 'm', flip: true, creaseCol: { 4: 2.2, 6: 2.2 } });
    for (const [r, f] of [[R[0], 0], [R[R.length - 1], 1]]) { const m = r.reduce((a, b) => v3.add(a, b), [0, 0, 0]).map((v) => v / 10); if (f) m[1] = 1027; const id = r.map((a) => c.vid(a)), o = c.vid(m); for (let k = 0; k < 10; k += 2) { const a = id[k], b = id[k + 1], d = id[(k + 2) % 10]; c.F.push(f ? [o, d, b, a] : [o, a, b, d]); c.tag.push(0); } }
    let g = subdivide(c, 3); let w = new Geo(g.p, g.i, g.n); if (w.volume() < 0) { w.flipWinding(); w.n = w.n.map((v) => -v); }
    const stalk = S.mesh(S.smin(14, S.capsule([1150, 838, 850], [1150, 872, 890], 17, 24), S.box([1150, 842, 852], [96, 46, 14], 6)), { h: 3 });
    const gl = extrude(poly.rect(142, 82, 26, 8), 3, { bevel: 1 }).apply(M4.mul(M4.t(1272, 926, 944), M4.rz(0.16), M4.ry(Math.PI / 2), M4.rz(Math.PI / 2)));
    const side = (q1) => (s > 0 ? q1 : q1.mirrorY());
    sc.part(`mirror-${s > 0 ? 'r' : 'l'}`, { name: `Door mirror, ${s > 0 ? 'right' : 'left'}`, cat: 'body', desc: 'Its inner face is shaped to steer air along the door shoulder into the rear scoop.', explode: [-40, 1010 * s, 60, 0.2] }).add(side(w), 'paint').add(side(stalk), 'satinBlack').add(side(gl), 'chrome');
  }
  // --- splitter, sill blades, diffuser, exhaust surround and tips
  {
    const pts = [[-905, 0], [-900, 180], [-880, 360], [-856, 500], [-812, 620], [-736, 730], [-648, 796], [-560, 836], [-470, 866], [-384, 884], [-384, 560], [-520, 420], [-640, 0]];
    const o = pts.concat(pts.slice(1, -1).reverse().map(([x, y]) => [x, -y]));
    sc.part('splitter', { name: 'Front splitter', cat: 'aero', desc: 'Black lip that keeps air from diving under the nose.', explode: [-640, 0, -140, 0] }).add(extrude(o, 20, { bevel: 3 }).at(0, 0, 122), 'satinBlack').add(symY(extrude([[-700, 620], [-440, 620], [-440, 862], [-520, 838], [-600, 802], [-700, 724]], 22, { bevel: 4 }).at(0, 0, 100)), 'rubber');
    for (const s of [1, -1]) { const path = spline([[402, 906, 150], [700, 914, 150], [1200, 917, 150], [1700, 916, 152], [2050, 914, 158], [2222, 910, 172]].map(([x, y, z]) => [x, y * s, z]), 40); sc.part('sill-blades', { name: 'Carbon sill blades', cat: 'aero', desc: 'Exposed carbon strips that seal the flat floor.', explode: [0, 0, -160, 0.05] }).add(sweep(path, 1, { profile: poly.rect(34, 16, 5, 4), up: [0, 1, 0] }), 'carbon'); }
    // flat floor
    const fl = [[-560, 540], [-392, 540], [-392, 560], [405, 560], [405, 880], [2225, 890], [2225, 560], [3004, 560], [3004, 800], [3060, 800]];
    const fo = [[-640, 0], ...fl, [3060, 0]]; sc.part('floor', { name: 'Flat underbody', cat: 'aero', desc: 'Panels cover the whole floor so air leaves cleanly through the diffuser.', explode: [0, 0, -260, 0] }).add(extrude(fo.concat(fo.slice(1, -1).reverse().map(([x, y]) => [x, -y])), 5, { bevel: 0.8 }).at(0, 0, 126), 'underbody');
    // diffuser
    const D = sc.part('diffuser', { name: 'Rear diffuser', cat: 'aero', desc: 'Carbon tunnel that speeds up the air under the car and pulls it onto the road.', explode: [520, 0, -240, 0] });
    const prof = (y) => [[3050, 128], [3180, 140], [3330, 176], [3440, 226], [3490, 262]].map(([x, z]) => [x, y, z]);
    const sheet = (ys, dz = 0) => { const P = [], I = []; const c2 = ys.map((y) => prof(y)); c2.forEach((r) => r.forEach(([x, y, z]) => P.push(x, y, z + dz))); const n = 5; for (let a = 0; a + 1 < ys.length; a++) for (let b = 0; b + 1 < n; b++) { const i = a * n + b; I.push(i, i + 1, i + n + 1, i, i + n + 1, i + n); } return new Geo(P, I); };
    const top = sheet([-640, -420, -200, 0, 200, 420, 640]); if (top.shade().n[2] > 0) top.flipWinding();
    D.add(thicken(top.shade(60), -5), 'carbon');
    for (const y of [-470, -170, 170, 470]) { const o2 = [[3060, 118], [3240, 118], [3470, 176], [3500, 240], [3470, 262], [3330, 182], [3180, 146], [3060, 134]]; D.add(extrude(o2, 7, { bevel: 1.5 }).apply(M4.mul(M4.t(0, y + 3.5, 0), M4.rx(Math.PI / 2))), 'carbon'); }
    const lip = spline([[-790, 232], [-640, 238], [-520, 262], [-468, 318], [-300, 322], [-130, 326]], 40); const lp = (sg) => lip.map(([y, z]) => { const h = rx(Math.max(-780, y) * 1, 330) || { p: [3520, 0, 0] }; return [h.p[0] - 6 - (y < -520 ? 40 : 0), y * sg, z]; });
    for (const sg of [1, -1]) D.add(sweep(lp(sg), 1, { profile: poly.rect(26, 13, 5, 4), up: [0, 0, 1] }), 'carbon');
    // mesh behind the aperture and reverse lamps
    const rf = q.rear; D.add(wireGrille(rf, LOWER_AP.concat().map((a) => a), 'rear', { du: 26, dv: 14, r: 1, depth: 52 }), 'mesh', { ao: false }).add(wireGrille(rf, LOWER_AP.map(([y, z]) => [-y, z]), 'rear', { du: 26, dv: 14, r: 1, depth: 52 }), 'mesh', { ao: false }).add(lite(backing(rf, q.lowAp, 95, 6), 1), 'dark');
    for (const sg of [1, -1]) { const h = rx(485 * sg, 357) || { p: [3500, 0, 0] }; const o3 = rnd([[-80, -24], [54, -24], [84, 25], [-80, 25]], 6).map(([a, b]) => [a * -sg, b]); const m = M4.mul(M4.t(h.p[0] - 34, 485 * sg, 358), M4.rz(-0.12 * sg), M4.ry(Math.PI / 2), M4.rz(Math.PI / 2)); D.add(extrude(o3, 6, { bevel: 1 }).apply(m), 'lens', { edge: 0 }).add(extrude(o3, 4, { bevel: 1 }).apply(m).at(-26, 0, 0), 'chrome').add(extrude(rnd([[-88, -32], [58, -32], [94, 33], [-88, 33]], 8).map(([a, b]) => [a * -sg, b]), 34, { holes: [o3], bevel: 1 }).apply(m).at(-30, 0, 0), 'gloss'); }
    // exhaust shroud and three tips
    const E = sc.part('exhaust-tips', { name: 'Exhaust outlets', cat: 'exhaust', desc: 'Three stacked outlets from the titanium silencer. The lower one opens fully above 3,000 rpm.', explode: [700, 0, -20, 0], facts: { Outlets: '3', Silencer: 'titanium' } });
    const sh = rnd([[-168, 446], [168, 446], [152, 400], [98, 300], [46, 208], [-46, 208], [-98, 300], [-152, 400]], [16, 16, 14, 20, 10, 10, 20, 14]), tips = [[-70, 382, 46], [70, 382, 46], [0, 295, 46]];
    E.add(extrude(sh, 62, { holes: tips.map(([y, z, r]) => poly.circle(r + 6, 40, y, z)), bevel: 4, bevelSeg: 3 }).apply(M4.mul(M4.t(3478, 0, 0), M4.ry(Math.PI / 2), M4.rz(Math.PI / 2))), 'carbon');
    for (const [y, z, r] of tips) E.add(revolve([[-120, r - 4], [-6, r - 4], [0, r - 2], [2, r], [0, r + 2.5], [-8, r + 2.5], [-120, r]], 56).at(3548, y, z), 'polished').add(cylX(r - 4.5, 3420, 3424, { seg: 40 }).at(0, y, z), 'dark');
  }
  // --- side scoops: haunch duct and lower intake duct
  for (const s of [1, -1]) {
    const sh = q.half(q.side, s), p = sc.part('scoops', { name: 'Radiator scoops', cat: 'aero', desc: 'Air runs along the door shoulder, under this blade and on to the rear radiators.', explode: [160, 0, 120, 0.15] });
    // lip thickness under the haunch blade
    const dk = q.half(q.deck, s), blade = lite(trim(dk, (x) => x - 2420, { hmin: 6 }), 0.15); p.add(offsetSurf(blade, -9).flip(), 'paint');
    // the shelf carries on under the blade, one millimetre below the quarter panel's own edge
    const sc3 = new Cage(); sc3.grid([[[2090, 815, 890.5], [2080, 745, 898], [2070, 674, 905]], [[2180, 810, 901.6], [2165, 735, 907.6], [2150, 661, 913.6]], [[2300, 803, 903], [2290, 728, 907], [2280, 648, 911]], [[2445, 801, 890], [2445, 722, 892], [2445, 632, 894]]].map((r) => r.map(([x, y, z]) => [x, y * s, z])), { tag: 'w' });
    const fg = subdivide(sc3, 3); let fl = new Geo(fg.p, fg.i, fg.n); if (fl.n[2] < 0) fl = fl.flip(); p.add(fl, 'paint').add(extrude(poly.ccw([[640, 898], [796, 898], [796, 920], [742, 956], [690, 984], [640, 994]].map(([a, b]) => [a * s, b])), 5).apply(M4.mul(M4.t(2438, 0, 0), M4.rz(Math.PI / 2), M4.rx(Math.PI / 2))), 'dark');
    const wall = new Cage(); wall.grid([[[2040, 694, 896], [2165, 684, 906], [2300, 678, 905], [2445, 676, 893]], [[2094, 685, 915], [2180, 678, 922], [2305, 668, 926], [2445, 664, 926]], [[2113, 672, 944], [2190, 662, 950], [2310, 650, 956], [2445, 644, 958]], [[2092, 656, 976], [2185, 646, 982], [2310, 634, 984], [2445, 626, 984]], [[2047, 634, 1008], [2180, 626, 1006], [2310, 616, 1005], [2445, 608, 1000]]].map((r) => r.map(([x, y, z]) => [x, y * s, z])), { tag: 'w' });
    const wg = subdivide(wall, 3), wq = new Geo(wg.p, wg.i, wg.n), out3 = wq.n[1] * s > 0 ? wq : wq.flip(); p.add(thicken(out3, 5), 'paint');
    p.add(lite(backing(sh, q.intakeS, 95, 10), 1), 'dark').add(well(sh, q.intakeS, 92, 3), 'paint');
  }
  // --- emblems
  {
    const ell = (a, b, n = 72) => Array.from({ length: n }, (_, k) => [a * Math.cos((k * TAU) / n), b * Math.sin((k * TAU) / n)]);
    const Lp = rnd([[0, 32], [27, 27], [-1, -4], [55, -4], [50, -18], [-26, -18], [-31, -13], [-28, -7]], 1.5);
    const emblem = (scale) => [extrude(ell(66, 38), 7, { holes: [ell(58, 31)], bevel: 2.2, bevelSeg: 3 }), extrude(Lp, 7, { bevel: 2, bevelSeg: 3 })].map((g) => g.scale(scale, scale, 1));
    const f = fx(0, 556), B = sc.part('emblems', { name: 'Emblems', cat: 'body', desc: 'Lexus emblems, the LFA script and the F badge on each front fender.', explode: [-700, 0, 40, 0], label: false });
    // seen from outside, local x must run to the viewer's right
    B.add(emblem(1).map((g) => g.apply(seat(f.p, f.n))), 'chrome').add(extrude(ell(60, 33), 2).apply(seat(f.p, f.n)), 'gloss');
    const r = rx(0, 848); const E2 = sc.part('emblems-rear', { name: 'Rear emblems', cat: 'body', label: false, explode: [640, 0, 120, 0.05] }); E2.add(emblem(0.8).map((g) => g.apply(seat(r.p, r.n))), 'chrome').add(extrude(ell(48, 26), 2).apply(seat(r.p, r.n)), 'gloss');
    const bar = (x0, y0, x1, y1, w = 4) => { const d = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / d) * w / 2, ny = ((x1 - x0) / d) * w / 2; return [[x0 + nx, y0 + ny], [x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny]]; };
    const word = [bar(-44, 10, -47, -10), bar(-48, -8, -26, -8), bar(-14, 10, -17, -10), bar(-15, 8, 9, 8), bar(-15, 0, 5, 0), bar(28, 10, 14, -10), bar(28, 10, 44, -10), bar(20, -4, 38, -4, 3.4)];
    const lb = rx(445, 640); E2.add(word.map((o) => extrude(poly.ccw(o), 4, { bevel: 0.8 }).apply(seat(lb.p, lb.n))), 'chrome');
    for (const s of [1, -1]) { const h = C.hit([470, 3000 * s, 700], [0, -s, 0]); const Fp = [bar(-26, 9, 30, 9, 6), bar(-12, -1, 16, -1, 5), bar(-14, 10, -24, -11, 7)]; B.add(Fp.map((o) => extrude(poly.ccw(o.map(([a, b]) => [a, b])), 4, { bevel: 0.8 }).apply(seat(h.p, h.n))), 'chrome'); }
    // number plate recess with the press-car plate
    const rec = (x, y, z) => (x < 3300 ? 500 : S.poly2(PLATE)(Math.abs(y), z)); E2.add(lite(offsetSurf(trim(q.rear, rec, { off: 3 }), -20), 0.3), 'paint').add(well(q.rear, sdOff(rec, 1.5), 20, 1), 'gloss');
    E2.add(edgeBead(trim(q.rear, rec, { off: -1 }), 5, { lift: -4 }), 'gloss');
    const pl0 = rx(0, 690), pl = { p: [pl0.p[0] - 14, 0, 690] }; E2.add(box(pl.p[0] - 2, 0, 688, 10, 524, 116, 3), 'white').add([bar(-92, 32, -92, -32, 11), bar(-97, -27, -52, -27, 11), bar(-26, 32, -26, -32, 11), bar(-31, 27, 18, 27, 11), bar(-31, 2, 12, 2, 11), bar(66, 34, 42, -32, 11), bar(66, 34, 92, -32, 11), bar(50, -12, 84, -12, 9)].map((o) => extrude(poly.ccw(o), 1.2).apply(seat([pl.p[0] + 3.2, 0, 688], [1, 0, 0]))), 'gloss');
  }
  // --- wiper (parked) and door handles, key cylinder
  {
    const w = sc.part('cowl'), g = (x, y, z) => { const h = C.hit([x, y, 3000], [0, 0, -1]); return h ? v3.mad(h.p, h.n, 10) : [x, y, z]; };
    void g; const arm = spline([[610, -420, 902], [575, -250, 911], [540, -60, 916], [520, 140, 912]], 24), blade = spline([[620, -560, 892], [575, -300, 905], [535, 0, 906], [528, 330, 898]], 30);
    w.add([sweep(arm, 6, { seg: 8 }), cylX(15, 0, 26).apply(M4.mul(M4.t(612, -424, 884), M4.ry(-Math.PI / 2)))], 'satinBlack').add(sweep(blade, 1, { profile: poly.rect(8, 16, 3, 3), up: [0, 0, 1] }), 'rubber');
  }
}
void DEG; void torusX; void filletPath;
