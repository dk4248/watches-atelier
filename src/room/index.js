import * as THREE from 'three';
import { h, setText } from '../ui/util.js';
import { createCarMaterials } from '../garage/materials.js';
import { buildEnvironment, STUDIOS } from '../garage/studio.js';
import { decodePack, fromBase64 } from '../garage/pack.js';
import { CARS } from '../garage/cars.js';
import { createHall, bayAt, HALL, MAX_BAYS } from './hall.js';

// The garage room: where everything starts and where you come back to. The cars stand in their bays as light
// versions; pointing at one switches its lights on, choosing one walks the camera to it and hands over to the
// full car. The watch box stands on the workbench at the far end.
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, k) => a + (b - a) * k, ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), ease2 = (t) => t * t * (3 - 2 * t);
const loadScript = (src) => new Promise((ok, bad) => { const e = document.createElement('script'); e.src = src; e.onload = () => { e.remove(); ok(); }; e.onerror = () => { e.remove(); bad(new Error(`cannot load ${src}`)); }; document.head.append(e); });
async function litePack(id) {
  if (typeof __CAR_DEV__ !== 'undefined' && __CAR_DEV__) return decodePack(new Uint8Array(await (await fetch(`/assets/cars/${id}.lite.bin`)).arrayBuffer()));
  const L = window.__carLite || (window.__carLite = {}); if (!L[id]) await loadScript(`${window.__carBase || 'cars/'}${id}.lite.js`); const d = L[id]; delete L[id]; return decodePack(fromBase64(d));
}

const CSS = `
html.room-on #ui, html.room-on #garage { display: none !important; }
#room { position: fixed; inset: 0; z-index: 4; pointer-events: none; color: #efe9df; font-family: var(--font-sans); transition: opacity .7s; }
#room::before { content: ''; position: absolute; inset: 0 0 auto; height: 150px; background: linear-gradient(to bottom, rgba(8,8,10,.78), transparent); transition: opacity .7s; } #room.bare::before { opacity: 0; } #room[hidden] { display: none; } #room.bare .r-chrome { opacity: 0; }
.r-chrome { transition: opacity .7s; }
.r-head { position: absolute; left: max(36px, var(--side-l)); top: 30px; } .r-head h1 { margin: 0; font-weight: 300; font-size: 38px; letter-spacing: -.01em; } .r-head p { margin: 6px 0 0; font-size: 14px; color: rgba(239,233,223,.66); }
.r-card { position: absolute; left: 50%; bottom: calc(var(--pad-b) + 92px); transform: translate(-50%, 10px); text-align: center; opacity: 0; transition: opacity .35s, transform .45s; text-shadow: 0 1px 14px rgba(0,0,0,.85), 0 0 3px rgba(0,0,0,.6); } .r-card.on { opacity: 1; transform: translate(-50%, 0); }
.r-card h2 { margin: 0; font-weight: 300; font-size: 44px; line-height: 1.1; } .r-card p { margin: 8px 0 0; font-size: 16px; color: rgba(239,233,223,.86); } .r-card small { display: block; margin-top: 12px; font-size: 13px; color: rgba(239,233,223,.62); }
.r-row { width: max-content; position: absolute; left: 50%; bottom: calc(var(--pad-b) + 26px); transform: translateX(-50%); display: flex; gap: 4px; pointer-events: auto; }
.r-row button { appearance: none; border: 0; border-bottom: 1px solid transparent; background: none; color: rgba(239,233,223,.62); padding: 9px 13px; font-size: 14px; white-space: nowrap; cursor: pointer; text-shadow: 0 1px 8px rgba(0,0,0,.9); transition: color .2s, border-color .2s; } .r-row button:hover, .r-row button.on, .r-row button:focus-visible { color: #fff; border-bottom-color: #ffb979; outline: none; }
.r-off { position: absolute; right: max(30px, var(--side-r)); top: 30px; pointer-events: auto; } .r-off button { appearance: none; border: 1px solid rgba(239,233,223,.3); background: rgba(12,12,14,.35); color: #efe9df; padding: 8px 15px; font-size: 13px; cursor: pointer; margin-left: 8px; } .r-off button:hover { border-color: #ffb979; }
.x-veil { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 3; pointer-events: none; opacity: 1; }
@media (max-width: 760px) { .r-card h2 { font-size: 30px; } .r-row { flex-wrap: wrap; justify-content: center; width: 96vw; } .r-head h1 { font-size: 26px; } }`;

// The last frame of one scene, kept on top while the next one starts underneath, then faded out.
export function holdFrame(canvas) {
  const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height; c.className = 'x-veil'; try { c.getContext('2d').drawImage(canvas, 0, 0); } catch { return { release() {} }; }
  document.body.append(c); let done = false; return { release(ms = 900) { if (done) return; done = true; c.style.transition = `opacity ${ms}ms ease`; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.opacity = '0'; setTimeout(() => c.remove(), ms + 120); })); } };
}

export function createRoom({ stage, watches = 4, options = null, host = null, onCar = () => {}, onBench = () => {}, onEnter = () => {} }) {
  const { renderer } = stage, canvas = renderer.domElement, docEl = document.documentElement, camera = new THREE.PerspectiveCamera(40, 1.6, 60, 40000);
  const st = { active: false, mode: 'ui', session: false, idleMs: 120000, fps30: false, fps60: false, hover: null, keyed: false, t: 0, showT: 0, lastInput: performance.now(), wokeAt: -1e9, px: 0, py: 0, sx: 0, sy: 0, yaw: 0, pitch: 0, dolly: 0, dollyTo: 0, busy: null, hour: null, lift: 0, off: false, refl: 0 };
  const levels = new Array(MAX_BAYS).fill(0.2); let bench = 0.4, hall = null, mats = null, env = null, booted = null; const cars = []; // { def, k, bay, root, group, ready }
  const HOME = { p: [0, 2550, 9900], t: [0, 640, -2600], fov: 40 };

  // ------------------------------------------------------------------ interface
  if (!document.getElementById('room-css')) { const s = document.createElement('style'); s.id = 'room-css'; s.textContent = CSS; document.head.append(s); }
  const E = { name: h('h2'), sub: h('p'), hint: h('small'), title: h('h1', null, 'The garage'), time: h('p') }; E.card = h('div', { class: 'r-card', 'aria-live': 'polite' }, E.name, E.sub, E.hint); E.row = h('nav', { class: 'r-row r-chrome', 'aria-label': 'Choose' });
  const top = h('div', { class: 'r-off r-chrome' }, h('button', { type: 'button', title: 'Back to the wallpaper (Space)', onclick: () => goWall() }, 'Wallpaper'), h('button', { type: 'button', title: 'Switch the wallpaper off (P)', onclick: () => power() }, 'Off'));
  E.root = h('div', { id: 'room', hidden: true }, h('header', { class: 'r-head r-chrome' }, E.title, E.time), E.card, E.row, top); document.body.append(E.root);
  const items = () => [...cars.map((c) => c.def.id), 'bench'], button = (id, label) => { const b = h('button', { type: 'button', 'data-id': id, onclick: () => enter(id), onpointerenter: () => { point(id); st.keyed = true; }, onpointerleave: () => { st.keyed = false; }, onfocus: () => { point(id); st.keyed = true; } }, label); E.row.append(b); return b; };

  // ------------------------------------------------------------------ building
  function boot() {
    if (booted) return booted;
    hall = createHall(renderer, { watches }); mats = createCarMaterials(); env = buildEnvironment(renderer, { ...STUDIOS.dark, room: [0.006, 0.02, 0.05], horizon: 0.09, floor: 0.012, top: 5.2, side: 1.5, rim: 1.2, tint: [1, 0.98, 0.94] }, 512); hall.scene.environment = env.texture; hall.scene.environmentIntensity = 0.5;
    CARS.slice(0, MAX_BAYS).forEach((def, k) => { const bay = bayAt(k); def.viewAz = bay.x < 0 ? 140 : 40; /* always seen from across the aisle */ const root = new THREE.Group(), group = new THREE.Group(), cx = (def.box.min[0] + def.box.max[0]) / 2; root.position.set(bay.x, 0, bay.z); root.rotation.y = bay.turn; group.rotation.x = -Math.PI / 2; group.position.x = -cx; root.add(group); hall.scene.add(root); root.updateMatrixWorld(true);
      cars.push({ def, k, bay, root, group, ready: false, cx, box: new THREE.Box3(new THREE.Vector3(def.box.min[0] - cx, 0, -def.box.max[1]), new THREE.Vector3(def.box.max[0] - cx, def.box.max[2], def.box.max[1])) }); });
    hall.marks(cars.map((c) => ({ x: c.bay.x, z: c.bay.z, turn: c.bay.turn, len: c.def.box.max[0] - c.def.box.min[0], wid: 2 * c.def.box.max[1] }))); E.row.textContent = ''; for (const c of cars) button(c.def.id, c.def.short || `${c.def.brand} ${c.def.label}`); button('bench', 'Watch box');
    booted = (async () => { for (const c of cars) { try { await park(c); } catch (e) { console.warn('[room]', c.def.id, e.message); } await new Promise((r) => setTimeout(r, 16)); } })(); return booted;
  }
  async function park(c) {
    const pack = await litePack(c.def.id), g = `bay${c.k}`; c.mats = new Set();
    for (const p of pack.parts) for (const m of p.meshes) { const mat = mats.get(m.m, g); mat.envMap = env.texture; c.mats.add(mat); const o = new THREE.Mesh(pack.geos[m.g], mat); if (/^glass|^lens|crystal/.test(m.m)) o.renderOrder = 10; c.group.add(o); }
    paint(c); mats.lamps(0, g); c.lit = -1; c.ready = true;
  }
  function paint(c) { let i = 0; try { i = Number(JSON.parse(localStorage.getItem('garage.paint') || '{}')[c.def.id] || 0); } catch { /* ignore */ } const p = c.def.paints[i] || c.def.paints[0]; if (c.paint !== p) { c.paint = p; mats.setPaint(p, `bay${c.k}`); for (const m of c.mats) m.envMap = env.texture; } }

  // ------------------------------------------------------------------ pointing
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), inv = new THREE.Matrix4(), local = new THREE.Ray(), hit = new THREE.Vector3(), benchBox = new THREE.Box3(new THREE.Vector3(-1750, 300, HALL.z1), new THREE.Vector3(1750, 2300, HALL.bench[2] + 480));
  function at(x, y) {
    const r = canvas.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); let best = null, bd = 1e9;
    for (const c of cars) { inv.copy(c.root.matrixWorld).invert(); local.copy(ray.ray).applyMatrix4(inv); if (local.intersectBox(c.box, hit)) { const d = hit.distanceTo(local.origin); if (d < bd) { bd = d; best = c.def.id; } } }
    if (ray.ray.intersectBox(benchBox, hit) && hit.distanceTo(ray.ray.origin) < bd) best = 'bench'; return best;
  }
  function point(id) {
    if (st.hover === id) return; st.hover = id; canvas.style.cursor = id ? 'pointer' : ''; for (const b of E.row.children) b.classList.toggle('on', b.dataset.id === id); E.card.classList.toggle('on', !!id); if (!id) return;
    if (id === 'bench') { setText(E.name, 'The watch box'); setText(E.sub, `${watches} watches with working movements`); setText(E.hint, 'Click to open it'); } else { const d = CARS.find((c) => c.id === id); setText(E.name, d.title); setText(E.sub, d.subtitle); setText(E.hint, 'Click to walk over'); }
  }

  // ------------------------------------------------------------------ camera
  const pose = { p: new THREE.Vector3(), t: new THREE.Vector3(), fov: 41 }, _a = new THREE.Vector3(), _b = new THREE.Vector3();
  const homePose = () => { const a = camera.aspect; return { p: new THREE.Vector3(...HOME.p), t: new THREE.Vector3(...HOME.t), fov: a > 1.5 ? HOME.fov : clamp((2 * Math.atan((Math.tan((HOME.fov * Math.PI) / 360) * 1.5) / a) * 180) / Math.PI, HOME.fov, 78) }; };
  const benchPose = () => ({ p: new THREE.Vector3(200, 1500, HALL.bench[2] + 1230), t: new THREE.Vector3(10, 1010, HALL.bench[2] + 40), fov: 32 });
  // the full car's own camera pose, placed where the parked car stands
  function carPose(c, q) { const D = Math.PI / 180, a = q.az * D, e = q.el * D, k = Math.cos(e), T = new THREE.Vector3(q.t[0] - c.cx, q.t[2], -q.t[1]), P = new THREE.Vector3(T.x - Math.sin(a) * k * q.d, T.y + Math.sin(e) * q.d, T.z + Math.cos(a) * k * q.d); return { p: P.applyMatrix4(c.root.matrixWorld), t: T.applyMatrix4(c.root.matrixWorld), fov: q.fov }; }
  const blend = (a, b, k, arc = 0) => { const o = { p: a.p.clone().lerp(b.p, k), t: a.t.clone().lerp(b.t, k), fov: lerp(a.fov, b.fov, k) }; o.p.y += Math.sin(k * Math.PI) * arc; return o; };
  function put(q) { camera.position.copy(q.p); camera.up.set(0, 1, 0); camera.lookAt(q.t); if (Math.abs(camera.fov - q.fov) > 1e-3) { camera.fov = q.fov; camera.updateProjectionMatrix(); } pose.p.copy(q.p); pose.t.copy(q.t); pose.fov = q.fov; camera.updateMatrixWorld(true); }
  // free look: the camera leans with the pointer, turns when dragged, and walks up the aisle when you scroll
  function idlePose() {
    const q = homePose(); let away = 0; const id = st.hover; st.dolly += (st.dollyTo - st.dolly) * 0.09; const k = ease2(clamp(st.dolly, 0, 1));
    if (k > 0) { const aim = id === 'bench' ? benchPose() : id ? (() => { const c = cars.find((x) => x.def.id === id); return c ? { p: new THREE.Vector3(c.bay.x * 0.12, 1560, c.bay.z + 5200), t: new THREE.Vector3(c.bay.x, 640, c.bay.z), fov: 38 } : null; })() : { p: new THREE.Vector3(0, 1650, 3000), t: new THREE.Vector3(0, 1000, -8000), fov: q.fov }; if (aim) { st.aim = aim; } if (st.aim) { const z = blend(q, st.aim, k * (id === 'bench' ? 0.72 : 0.62)); q.p.copy(z.p); q.t.copy(z.t); q.fov = z.fov; away = k; } }
    st.sx += (st.px - st.sx) * 0.05; st.sy += (st.py - st.sy) * 0.05; const drift = Math.sin(st.t * 0.12) * 60; q.p.x += st.sx * 420 * (1 - away * 0.6) + drift; q.p.y += -st.sy * 130; _a.subVectors(q.t, q.p); const l = _a.length(); _a.applyAxisAngle(_b.set(0, 1, 0), -st.sx * 0.05 + st.yaw); _a.normalize(); _a.y += -st.sy * 0.02 + st.pitch; q.t.copy(q.p).addScaledVector(_a.normalize(), l); return q;
  }
  // wallpaper: a slow walk through the hall while the light moves from bay to bay
  function showPose(t) {
    // home, then every car from across the aisle, then the bench, and back over the top
    const K = [[0, HOME.p, HOME.t, -1]]; let T = 0; for (const c of cars) { const side = Math.sign(c.bay.x); T += 15; K.push([T, [-side * 1000, 1420, c.bay.z + 3900], [c.bay.x * 0.96, 700, c.bay.z], c.k]); } K.push([T + 15, [420, 1700, HALL.bench[2] + 3400], [0, 1080, HALL.bench[2]], 99], [T + 31, [-1100, 2500, -1500], [600, 1000, -11000], -1], [T + 47, HOME.p, HOME.t, -1]);
    const P = T + 47, u = ((t % P) + P) % P;
    let i = 0; while (i < K.length - 2 && u >= K[i + 1][0]) i++; const f = (j, w) => new THREE.Vector3(...K[clamp(j, 0, K.length - 1)][w]), wrap = (j, w) => f(j < 0 ? K.length - 2 : j > K.length - 1 ? 1 : j, w), s = (u - K[i][0]) / (K[i + 1][0] - K[i][0]), k = s * s * (3 - 2 * s), cr = (w) => { const a = wrap(i - 1, w), b = f(i, w), c = f(i + 1, w), d = wrap(i + 2, w), k2 = k * k, k3 = k2 * k; return b.clone().multiplyScalar(2).addScaledVector(c.clone().sub(a), k).add(a.clone().multiplyScalar(2).addScaledVector(b, -5).addScaledVector(c, 4).sub(d).multiplyScalar(k2)).add(a.clone().negate().addScaledVector(b, 3).addScaledVector(c, -3).add(d).multiplyScalar(k3)).multiplyScalar(0.5); };
    const q = { p: cr(1), t: cr(2), fov: homePose().fov }; q.p.x = clamp(q.p.x, -1500, 1500); return { q, bay: K[s < 0.5 ? i : i + 1][3] };
  }

  // ------------------------------------------------------------------ going somewhere
  const fly = (to, dur, arc = 0) => new Promise((ok) => { st.busy = { t: 0, dur, a: { p: pose.p.clone(), t: pose.t.clone(), fov: pose.fov }, b: to, arc, ok }; });
  async function enter(id) {
    if (st.busy || st.going || !st.active) return; const c0 = cars.find((x) => x.def.id === id); if (id !== 'bench' && !c0) return; onEnter(id); st.going = id; point(id); E.root.classList.add('bare'); E.card.classList.remove('on'); st.lift = 1;
    try { if (id === 'bench') { await fly(benchPose(), 1.9); await onBench(); } else { const c = cars.find((x) => x.def.id === id); await fly(carPose(c, onCar.pose(c.def, camera.aspect)), 2.1, 60); setText(E.name, c.def.title); setText(E.sub, 'Getting the engine ready'); setText(E.hint, ''); E.card.classList.add('on'); try { await onCar(id); } finally { E.card.classList.remove('on'); } } } catch (e) { console.error('[room]', e); st.going = null; E.root.classList.remove('bare'); await fly(homePose(), 1.4); } finally { st.going = null; E.root.classList.remove('bare'); }
  }
  function goWall() { if (!st.active || st.mode === 'wall') return; st.mode = 'wall'; st.session = true; point(null); E.root.classList.add('bare'); docEl.classList.add('nocursor'); st.lead = { t: 0, a: { p: pose.p.clone(), t: pose.t.clone(), fov: pose.fov } }; st.showT = 0; }
  function wake() { if (st.mode !== 'wall') return; st.mode = 'ui'; st.wokeAt = performance.now(); docEl.classList.remove('nocursor'); E.root.classList.remove('bare'); st.dolly = st.dollyTo = 0; st.yaw = st.pitch = 0; fly(homePose(), 1.6); }
  function power() { if (host) { host.close(); return; } st.off = !st.off; }

  let down = null; const on = () => st.active && !st.suspended;
  function input(e) { if (!on()) return; st.lastInput = performance.now(); if (st.off) { if (e.type === 'pointerdown') power(); return; } if (st.mode === 'wall') { if (e.type === 'keydown' && /^(Shift|Control|Alt|Meta)/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); wake(); return; } if (e.type !== 'wheel' || !(e.target === canvas)) return; e.preventDefault(); e.stopPropagation(); if (performance.now() - st.wokeAt < 450 || st.busy || st.going) return;
    // zooming in on something is the same as choosing it
    const d = (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY) * (e.ctrlKey ? 4 : 1); if (st.dollyTo < 0.04 && !st.keyed) point(at(e.clientX, e.clientY)); st.dollyTo = clamp(st.dollyTo - d * 0.0011, 0, 1.02); if (st.dollyTo > 1 && st.hover) { st.dollyTo = 1; enter(st.hover); } }
  for (const n of ['pointerdown', 'wheel', 'keydown']) window.addEventListener(n, input, { capture: true, passive: false });
  canvas.addEventListener('pointerdown', (e) => { if (on() && st.mode === 'ui' && performance.now() - st.wokeAt > 300) down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, far: 0 }; });
  window.addEventListener('pointermove', (e) => { if (!on()) return; if (!host || e.buttons) st.lastInput = performance.now(); if (st.mode !== 'ui') return; st.px = (e.clientX / innerWidth) * 2 - 1; st.py = (e.clientY / innerHeight) * 2 - 1; if (down) { st.yaw = clamp(st.yaw + (e.clientX - down.lx) * 0.0016, -1.1, 1.1); st.pitch = clamp(st.pitch + (e.clientY - down.ly) * 0.0012, -0.3, 0.42); down.far = Math.max(down.far, Math.hypot(e.clientX - down.x, e.clientY - down.y)); down.lx = e.clientX; down.ly = e.clientY; return; } if (e.target === canvas && !st.busy && !st.going && st.dollyTo < 0.04) { st.keyed = false; point(at(e.clientX, e.clientY)); } }, { passive: true });
  window.addEventListener('pointerup', (e) => { const d = down; down = null; if (!d || !on() || st.mode !== 'ui' || st.busy || st.going || d.far > 6) return; const id = at(e.clientX, e.clientY); if (id) enter(id); });
  window.addEventListener('keydown', (e) => { if (!on() || st.mode !== 'ui' || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return; const k = e.key, L = items(), i = L.indexOf(st.hover); if ((k === ' ' || k === 'Enter') && e.target.closest?.('button')) return;
    if (k === 'ArrowRight' || k === 'ArrowDown') { st.keyed = true; point(L[(i + 1) % L.length]); } else if (k === 'ArrowLeft' || k === 'ArrowUp') { st.keyed = true; point(L[(i + L.length - 1 + (i < 0 ? 1 : 0)) % L.length]); } else if (k === 'Enter' && st.hover) enter(st.hover); else if (k === 'b' || k === 'B') enter('bench'); else if (k === ' ' || (k === 'Escape' && st.session)) goWall(); else if (k === 'p' || k === 'P') power(); else if (/^[1-6]$/.test(k) && cars[k - 1]) enter(cars[k - 1].def.id); else return; e.preventDefault(); });
  window.addEventListener('resize', () => { if (st.active) resize(); });
  function resize() { camera.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight); camera.updateProjectionMatrix(); }

  // ------------------------------------------------------------------ frame
  function frame(dt) {
    if (st.off || !hall) return; dt = Math.min(dt, 0.1); st.t += dt; const o = options?.(); void o; let wallBay = -1;
    const dpr = window.devicePixelRatio || 1, native = (canvas.clientWidth * canvas.clientHeight * dpr * dpr) / 1e6, mp = Math.min(native, st.mode === 'wall' ? 6 : 9.2); if (Math.abs(stage.pixelBudget - mp) > 0.01) stage.setPixelBudget(mp);
    if (st.busy) { const b = st.busy; b.t += dt; const k = Math.min(1, b.t / b.dur); put(blend(b.a, b.b, ease(k), b.arc)); if (k >= 1) { st.busy = null; b.ok(); } }
    else if (st.mode === 'wall') { st.showT += dt; const s = showPose(st.showT); wallBay = s.bay; let q = s.q; if (st.lead) { st.lead.t += dt; const k = Math.min(1, st.lead.t / 3); q = blend(st.lead.a, q, ease(k)); if (k >= 1) st.lead = null; } put(q); }
    else if (!st.going && !st.suspended) put(idlePose());
    const hour = st.hour ?? hall.tick(st.t); if (st.hour !== null) hall.tick(st.t); hall.setHour(hour); const f = 1 - Math.exp(-dt * 4.5), rest = 0.16 + 0.16 * Math.min(1, hall.day), focus = st.going || st.hover, any = !!focus && st.mode === 'ui';
    for (const c of cars) { const want = st.mode === 'wall' ? (wallBay === c.k ? 1 : wallBay < 0 ? 0.6 : 0.22) : focus === c.def.id ? 1 : any ? rest * 0.7 : 0.46; levels[c.k] += (want - levels[c.k]) * f; if (!c.ready) continue; const v = levels[c.k], amb = 0.10 + hall.day * 0.32; for (const m of c.mats) m.envMapIntensity = amb + v * 0.95; const lit = clamp((v - 0.5) * 2.4, 0, 1); if (Math.abs(lit - c.lit) > 0.01) { c.lit = lit; mats.lamps(0.02 + lit, `bay${c.k}`); } }
    for (let k = cars.length; k < MAX_BAYS; k++) levels[k] += (0.10 - levels[k]) * f;
    const wantB = st.mode === 'wall' ? (wallBay === 99 ? 1 : 0.35) : focus === 'bench' ? 1 : any ? 0.1 : 0.5; bench += (wantB - bench) * f; hall.light(levels, bench);
    if (st.mode === 'ui') { const d = new Date(); setText(E.time, d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })); if (st.session && st.idleMs < Infinity && !st.busy && !st.going && performance.now() - st.lastInput > st.idleMs) goWall(); }
    draw();
  }
  function draw() { renderer.toneMapping = THREE.NeutralToneMapping; renderer.clippingPlanes = []; if (st.refl++ % 2 === 0 || st.still) hall.reflect(camera, true); renderer.render(hall.scene, camera); }

  return {
    st, camera, cars, levels, frame, draw, enter, point, goWall, wake, put, get hall() { return hall; }, get active() { return st.active; }, get ready() { return booted; },
    frameInterval() { return st.off || document.hidden ? Infinity : st.fps30 || (st.mode === 'wall' && !st.fps60 && performance.now() - st.lastInput > 20000) ? 33 : 0; },
    // from: null (start), 'bench', or { id, pose } to step back from a car
    async open({ wallpaper = false, from = null } = {}) {
      const first = !booted; const o = options?.(); if (o) Object.assign(st, { session: st.session || o.session, idleMs: o.idleMs, fps30: o.fps30, fps60: o.fps60 }); st.active = true; st.suspended = false; st.off = false; st.going = null; st.busy = null; st.hover = null; st.dolly = st.dollyTo = 0; st.yaw = st.pitch = 0; st.lastInput = performance.now(); docEl.classList.add('room-on'); E.root.hidden = false; resize(); const ready = boot(); for (const c of cars) if (c.ready) paint(c); E.card.classList.remove('on'); for (const b of E.row.children) b.classList.remove('on');
      if (wallpaper) { st.mode = 'wall'; st.session = true; E.root.classList.add('bare'); } else { st.mode = 'ui'; E.root.classList.remove('bare'); docEl.classList.remove('nocursor'); }
      if (from === 'bench') put(benchPose()); else if (from) { const c = cars.find((x) => x.def.id === from.id); if (c) { put(carPose(c, from.pose)); levels[c.k] = 1; } } else put(homePose());
      if (from) fly(homePose(), 2); if (first) await ready;
    },
    async prepare() { await boot(); }, home: () => fly(homePose(), 1.6),
    // the room stays loaded behind the watch box and lets go when a machine takes over
    suspend(on = true) { st.suspended = on; E.root.hidden = on; },
    close() { st.active = false; st.suspended = false; st.busy = null; E.root.hidden = true; canvas.style.cursor = ''; docEl.classList.remove('room-on', 'nocursor'); },
  };
}
