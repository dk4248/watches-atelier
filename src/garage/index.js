import { openAmount } from '../ui/zoomopen.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { setText, fmtInt, firstSentence } from '../ui/util.js';
import { createLabels } from '../ui/labels.js';
import { decodePack, fromBase64 } from './pack.js';
import { createCarMaterials } from './materials.js';
import { createStudio } from './studio.js';
import { createFloor } from './floor.js';
import { createGauges } from './gauge.js';
import { createEngineFx } from './fx.js';
import { createEngineKin } from './engine-kin.js';
import { createChassisKin, createDriveKin } from './drive-kin.js';
import { createSim } from './sim.js';
import { createSound } from './sound.js';
import { Car } from './car.js';
import { CARS, getCar } from './cars.js';
import { buildDom } from './dom.js';
import { buildShow, createRig, ease } from './view.js';

// The garage: one car at a time, running, with its own scene, camera and interface on the shared canvas.
const SECTIONS = ['body', 'chassis', 'interior', 'engine', 'driveline'], KEY = 'garage.current', PAINT = 'garage.paint', clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const CATS = { body: 'Bodywork', glass: 'Glazing', lamps: 'Lamps', aero: 'Aerodynamics', interior: 'Cabin', structure: 'Structure', chassis: 'Chassis', bottom: 'Crank train', valvetrain: 'Valve gear', timing: 'Cam drive', castings: 'Castings', intake: 'Intake', exhaust: 'Exhaust', oil: 'Lubrication', cooling: 'Cooling', fuel: 'Fuel', ignition: 'Ignition', accessories: 'Accessories', driveline: 'Driveline', systems: 'Systems', turbo: 'Turbocharging', rotary: 'Rotors and housings' };

// Each car is one script file next to the page (cars/<id>.js), because a page opened from disk may load
// scripts but not fetch files. The development server hands out the packs themselves.
const loadScript = (src) => new Promise((ok, bad) => { const e = document.createElement('script'); e.src = src; e.onload = () => { e.remove(); ok(); }; e.onerror = () => { e.remove(); bad(new Error(`cannot load ${src}`)); }; document.head.append(e); });
async function loadPacks(id) {
  const P = window.__carPacks || (window.__carPacks = {}); if (typeof __CAR_DEV__ !== 'undefined' && __CAR_DEV__) return Promise.all(SECTIONS.map((s) => fetch(`/assets/cars/${id}.${s}.bin`).then((r) => { if (!r.ok) throw new Error(`missing ${id}.${s}`); return r.arrayBuffer(); }).then((b) => decodePack(new Uint8Array(b))).catch((e) => { console.warn('[garage]', e.message); return null; })));
  if (!P[id]) await loadScript(`${window.__carBase || 'cars/'}${id}.js`); const D = P[id]; delete P[id]; if (!D) throw new Error(`no data for ${id}`); return Promise.all(SECTIONS.map((s) => (D[s] ? decodePack(fromBase64(D[s])) : null)));
}

export function createGarage({ stage, host = null, onWatches = () => {}, onLeave = null, onLoaded = () => {}, storyOn = () => false, wall = null, options = null }) {
  const { renderer } = stage, canvas = renderer.domElement, docEl = document.documentElement;
  let studio = null, floor = null, mats = null, car = null, def = null, sim = null, kin = null, drive = null, chass = null, fx = null, gauges = null, show = null, labels = null, sway = null;
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 20, 60000); let controls = null, rig = null, scene = null;
  const st = { active: false, mode: 'ui', session: !!wall, idleMs: wall?.idleMs ?? 120000, view: 'exterior', cut: true, labels: true, exp: 0, expTo: 0, deep: 0, zoomOpen: true, ref: 0, flight: false, follow: null, sel: null, showT: 0, slow: 60, last: 0, lastInput: performance.now(), loading: false, wokeAt: -1e9, wallView: wall?.view || 'cinematic', fps30: !!wall?.fps30, fps60: !!wall?.fps60, wallLabels: wall?.labels ?? null, revving: false };
  const mix = { shell: 0, chassis: 0, driveline: 0, engine: 0, ghost: 0, exEng: 0, exCar: 0 }, goal = { ...mix };
  const sound = createSound();
  const E = buildDom(CARS, {
    sound: () => setSound(!sound.on), brake: (on) => brake(on),
    zoom: (k) => zoomBy(k), reset: () => setView(st.view, 0.9), view: (v) => setView(v), cut: () => setCut(!st.cut), labels: () => setLabels(!st.labels), doors: () => setDoors(!st.doors), explode: (v) => { st.zoomOpen = false; st.expTo = v; st.exp = v; },
    run: (m) => run(m), rev: (on) => rev(on), shift: (d) => { sim.shift(d); sim.s.brake = 0; E.run.set('manual'); if (d > 0 && sim.s.pedal < 0.2) sim.setPedal(0.55); }, slow: (v) => setSlow(v), garage: (v) => { if (onLeave && v !== false) onLeave(); else openPicker(v !== false && E.pick.hidden); }, watches: () => { openPicker(false); onWatches(); }, wall: () => goWall(), power: () => power(), select: (id) => select(id), focus: () => focus(), pick: (id) => { openPicker(false); load(id); },
  });

  const fxAt = new THREE.Group(); // gas and sparks move with an engine that sits off the centre line
  function boot() { // first use: the scene is only built when someone opens the garage
    if (studio) return; studio = createStudio(renderer, { mode: 'dark', size: 1024 }); scene = studio.scene; mats = createCarMaterials(); floor = createFloor(renderer); scene.add(floor.mesh); sway = new THREE.Group(); scene.add(sway); gauges = createGauges(mats);
    controls = new OrbitControls(camera, canvas); Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, rotateSpeed: 0.6, zoomSpeed: 0.8, minDistance: 130, maxDistance: 16000, zoomToCursor: true, maxPolarAngle: Math.PI * 0.53, enabled: false }); controls.addEventListener('start', () => { if (st.mode === 'ui') rig.stop(); }); rig = createRig(camera, controls);
  }
  // ------------------------------------------------------------------ loading
  async function load(id) {
    boot(); const d = getCar(id); if (def === d && car) return; const tick = st.want = {}; st.loading = true; E.load.classList.add('on'); try { localStorage.setItem(KEY, d.id); } catch { /* private mode */ }
    await new Promise((r) => setTimeout(r, 30)); let packs; try { packs = await loadPacks(d.id); await Promise.all([300, 400, 500, 600].flatMap((w) => [`${w} 40px Jost`, `italic ${w} 40px Jost`]).map((f) => document.fonts.load(f))).catch(() => {}); } catch (e) { st.loading = false; E.load.classList.remove('on'); throw e; } if (st.want !== tick) return; // another car was picked meanwhile
    if (car) { select(null); sway.remove(car.root); fx?.dispose(); car.dispose(); }
    st.follow = null; def = d; car = new Car(mats); SECTIONS.forEach((s, k) => { if (packs[k]) car.addPack(packs[k], s); }); sway.add(car.root); car.root.updateMatrixWorld(true);
    sim = createSim(d.spec.engine, d.spec.driveline); sim.s.slow = st.slow; sound.setCar(d.spec.engine); kin = createEngineKin(car, d.spec.engine); drive = createDriveKin(car, d.spec); chass = createChassisKin(car, d.spec); fxAt.position.set(0, d.spec.engine.offsetY || 0, 0); car.root.add(fxAt); fx = createEngineFx(kin, d.spec.engine, fxAt);
    let pi = 0; try { pi = Number(JSON.parse(localStorage.getItem(PAINT) || '{}')[d.id] || 0); } catch { /* ignore */ } setPaint(d.paints[pi] ? pi : 0); for (const p of car.list) car.centre(p);
    const B = d.box, w = d.spec.chassis; floor.footprint({ x0: B.min[0], x1: B.max[0], half: B.max[1], tyres: Object.values(w.corners).map((c) => [c.at[0], c.at[1], c.front ? 255 : 290]) });
    makeLabels(); document.title = d.title; setText(E.title, d.title); setText(E.carName, d.label); E.sub.textContent = d.subtitle; for (const c of E.cards.children) c.setAttribute('aria-current', String(c.dataset.id === d.id));
    E.paints.textContent = ''; d.paints.forEach((p, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'g-dot'; b.style.background = p.color; b.title = p.n; b.setAttribute('aria-label', p.n); b.setAttribute('aria-pressed', String(k === pi)); b.onclick = () => setPaint(k); E.paints.append(b); });
    E.fire.title = d.spec.engine.rotary ? 'The two rotors; each one lights when it fires, once in every turn of the shaft' : 'Cylinders in firing order; each one lights as it fires'; E.fire.textContent = ''; for (const c of d.spec.engine.order) { const s = document.createElement('span'); s.textContent = c; E.fire.append(s); } E.red.style.width = `${(1 - d.spec.engine.redline / (d.spec.engine.limiter * 1.04)) * 100}%`;
    applyTheme(); show = null; setCut(st.cut); setLabels(st.labels); setSlow(st.slow); run('idle'); if (st.mode === 'wall') startShow(); else { setView(st.view, 0.01); if (!st.still) { const p = rig.read(); p.d *= 1.25; p.az -= 14; rig.put(p); setView(st.view, 1.6); } }
    await warm(tick, st.cover); if (st.want !== tick) return;
    st.loading = false; E.load.classList.remove('on'); onLoaded(def); { const id = d.id; if (d.doorsShow) setTimeout(() => { if (st.active && st.mode === 'ui' && def.id === id && st.view === 'exterior' && sim.s.mode === 'idle' && st.expTo < 0.01) setDoors(true); }, 1500); }
  }
  // Every look the car can take, drawn once while it loads: otherwise the first time it opens up, the picture
  // stands still for seconds while the graphics card builds its programs. cover() paints the old scene back on top.
  async function warm(tick, cover) {
    const keep = { ...mix }, tm = renderer.toneMapping, looks = [{ shell: 0.5, chassis: 0.5, driveline: 0.5, engine: 0, ghost: 0.5 }, { shell: 1, chassis: 1, driveline: 1, engine: 0, ghost: 0 }, { shell: 1, chassis: 1, driveline: 0, engine: 0, ghost: 0 }, { shell: 1, chassis: 0.5, driveline: 1, engine: 0, ghost: 1 }, { shell: 0, chassis: 0, driveline: 0, engine: 0, ghost: 0 }];
    for (const p of car.list) p.hide = false; car.setDoors(0.001, def.hinge); car.setCutaway(true); fx.set(true, 1); fx.update(sim.s);
    for (const m of looks) {
      if (st.want !== tick) return; const dress = () => { Object.assign(mix, m); car.setMix(mix); car.applyVisible(); renderer.toneMapping = THREE.NeutralToneMapping; renderer.clippingPlanes = []; };
      dress(); try { await renderer.compileAsync(scene, camera); } catch { /* drawn below anyway */ } if (st.want !== tick) return; dress(); studio.key.shadow.needsUpdate = true; if (m.chassis < 1) { floor.mesh.visible = true; floor.render(scene, camera); } renderer.render(scene, camera); cover?.(); await new Promise((r) => setTimeout(r, 0));
    }
    car.setDoors(0); Object.assign(mix, keep); car.setMix(mix); car.dirty = true; renderer.toneMapping = tm;
  }
  function applyTheme() { const t = def.theme, S = docEl.style; docEl.setAttribute('data-theme', 'dark'); S.setProperty('--bg-top', t.bg[0]); S.setProperty('--bg-bottom', t.bg[1]); S.setProperty('--paper', t.bg[1]); S.setProperty('--accent', t.accent); S.setProperty('--accent-soft', `${t.accent}26`); S.setProperty('--veil', 'rgba(14,16,20,.62)'); S.setProperty('--sheet', 'rgba(20,23,28,.95)'); const c = document.createElement('canvas'); c.width = 4; c.height = 512; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, t.bg[1]); q.addColorStop(0.46, t.bg[0]); q.addColorStop(1, t.bg[1]); g.fillStyle = q; g.fillRect(0, 0, 4, 512); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; scene.background?.dispose?.(); scene.background = x; floor.set({ tint: t.floor, fog: t.bg[0] }); }
  function setPaint(k) { mats.setPaint(def.paints[k]); try { const o = JSON.parse(localStorage.getItem(PAINT) || '{}'); o[def.id] = k; localStorage.setItem(PAINT, JSON.stringify(o)); } catch { /* ignore */ } [...E.paints.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === k))); }

  // ------------------------------------------------------------------ labels, panel, picking
  const rect = { minX: 0, maxX: 0, minY: 0, maxY: 0 }, _v = new THREE.Vector3(), reg = { parts: [], explode: 0, xray: false, byId: new Map(), anchorWorld: (p, v) => v.copy(p.p.c).add(p.p.object.position).applyMatrix4(car.root.matrixWorld) };
  function makeLabels() {
    labels?.reset(); reg.parts = car.list.filter((p) => p.label !== false).map((p) => ({ id: p.id, name: p.name, side: 'both', exposed: true, priority: p.priority ?? 2, facts: p.facts || {}, object: p.object, p })); reg.byId = new Map(reg.parts.map((q) => [q.id, q]));
    if (!labels) labels = createLabels({ reg, stage: { camera, controls: { target: controls.target } }, root: scene }, { projectContentRect: contentRect }, { layer: E.labels, svg: E.svg, onHover: (id) => { if (st.mode === 'ui') { st.hover = id; car.highlight(id || st.sel); } }, onSelect: (id) => select(id), getSelected: () => st.sel });
    viewport();
  }
  const driveBox = () => ({ min: [Math.min(def.gearBox.min[0], def.engineBox.min[0]), -300, 150], max: [Math.max(def.gearBox.max[0], def.engineBox.max[0]), 300, 760] }); // engine and gearbox: how they connect is the point
  function contentRect(ex, w, h2, out) { // screen box of what is on show
    const eng = mix.shell > 0.5 && mix.chassis > 0.5 && mix.driveline > 0.5, gb = mix.driveline < 0.5 && mix.chassis > 0.5, b = eng ? def.engineBox : gb ? driveBox() : def.box; out.minX = out.minY = 1e9; out.maxX = out.maxY = -1e9; const g = eng ? mix.exEng * 420 : mix.exCar * 700;
    for (let k = 0; k < 8; k++) { _v.set(k & 1 ? b.max[0] + g : b.min[0] - g, k & 2 ? b.max[1] + g : b.min[1] - g, k & 4 ? b.max[2] + g : b.min[2]).applyMatrix4(car.root.matrixWorld).project(camera); const x = ((_v.x + 1) / 2) * w, y = ((1 - _v.y) / 2) * h2; out.minX = Math.min(out.minX, x); out.maxX = Math.max(out.maxX, x); out.minY = Math.min(out.minY, y); out.maxY = Math.max(out.maxY, y); } out.minX = Math.max(out.minX, w * 0.16); out.maxX = Math.min(out.maxX, w * 0.84); void rect; return out;
  }
  function viewport() { if (!labels) return; const w = canvas.clientWidth, h2 = canvas.clientHeight, bare = st.mode !== 'ui', b = bare ? 170 : 104; labels.setViewport({ canvas: false, w, h: h2, s: 1, top: bare ? 40 : 128, bottom: b, left: 70, right: st.sel && !bare ? 370 : 24, phone: w < 700, sub: w > 900 }); labels.relayout(); }
  function wanted(p) { // which labels suit the view; a group that is on its way out loses them at once
    const q = p.p, grp = q.section === 'engine' ? 'engine' : q.section === 'driveline' ? 'driveline' : q.section === 'chassis' ? 'chassis' : 'shell'; if (goal[grp] > 0.5 && mix[grp] > 0.02) return false; const on = q.shown !== false && !q.hide && !(car.cut && q.cutHide); if (!on || (mix.exCar < 0.05 && mix.shell < 0.4 && ['engine', 'driveline'].includes(q.section))) return false; if (mix.shell > 0.6 && (q.section === 'body' || q.section === 'interior')) return false; const pr = q.priority ?? 2; if (st.mode === 'wall') return pr <= 1; return pr <= (mix.exEng > 0.4 || mix.exCar > 0.4 || st.view === 'engine' || st.view === 'drive' ? 2 : 1);
  }
  function select(id) {
    const p = id && car.parts.get(id); st.sel = p ? p.id : null; car?.highlight(st.sel);
    if (p) { setText(E.pCat, CATS[p.cat] || ''); setText(E.pName, p.name); setText(E.pDesc, p.desc || ''); E.pFacts.textContent = ''; for (const [k, v] of Object.entries(p.facts || {})) { const r = E.pFacts.insertRow(), a = document.createElement('th'), b = r.insertCell(); a.textContent = k; b.textContent = v; r.prepend(a); } }
    E.panel.classList.toggle('open', !!p); E.panel.toggleAttribute('inert', !p); E.panel.setAttribute('aria-hidden', String(!p)); viewport();
  }
  function focus() { const p = st.sel && car.parts.get(st.sel); if (!p) return; const c = car.centre(p), s = p.bounds.getSize(new THREE.Vector3()).length(), q = rig.read(); st.follow = p; rig.to({ t: [c.x + p.object.position.x, c.y + p.object.position.y, c.z + p.object.position.z], az: q.az, el: clamp(q.el, 4, 40), d: clamp(s * 2.1, 320, 9000), fov: 28 }, 1.1); }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
  function pickAt(x, y) { const r = canvas.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const L = []; for (const p of car.list) if (p.object.visible) for (const o of p.meshes) if (o.visible && !/glass|lens|crystal|dark/.test(o.userData.mat)) L.push(o); const hit = ray.intersectObjects(L, false)[0]; return hit?.object.userData.partId || null; }

  // ------------------------------------------------------------------ zooming in opens the car up
  // The part under the pointer stays where it is on the screen while its neighbours move away. The painted
  // skin is looked through: what is behind it is what the zoom is after.
  let zoomAt = -1e9; const _f = new THREE.Vector3();
  function follow(x, y) {
    const r = canvas.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const L = [], gone = (p) => (goal[p.section === 'interior' ? 'shell' : p.section] ?? 0) > 0.5; for (const p of car.list) { if (p.section === 'body' || gone(p) || (car.cut && p.cutHide)) continue; for (const o of p.meshes) { const t = o.userData.tag; if (!(t === 'full' && car.cut) && !(t === 'cut' && !car.cut)) L.push(o); } }
    const id = ray.intersectObjects(L, false)[0]?.object.userData.partId; st.follow = (id && car.parts.get(id)) || null;
  }
  // zooming all the way out: from a detail back to the whole car, from the car back to the garage
  let outAt = -1e9; function zoomedOut() {
    const t = performance.now(); if (st.flight || t - outAt < 900) return st.flight || t - outAt < 900; if (!car || camera.position.distanceTo(controls.target) < st.ref * 1.3) return false; outAt = t; if (st.view !== 'exterior') { setView('exterior', 1.4); return true; } if (onLeave) { onLeave(); return true; } return false;
  }
  // one step of the story: a view, a place to stand, and what the engine does meanwhile
  function step(k) {
    if (!car) return; const E1 = def.engineBox, rear = def.rear, d = def.closeD || 1150, at = (t, az, el, dist) => ({ t, az, el, d: dist, fov: 26 }); select(null); st.steer = 0; const lift = (p, k) => ({ ...p, t: [p.t[0], p.t[1], p.t[2] - p.d * Math.tan((p.fov * Math.PI) / 360) * k] }); // room for the text below
    const S = [() => { setView('exterior', 1.8); run('idle'); if (def.doorsShow) setDoors(true); }, () => { setCut(true); setView('engine', 2); rig.to(lift(rig.fit(E1, rear ? -34 : 38, 24, 26, 0.86, 0.86), 0.22), 2); run('idle'); setSlow(60); }, () => { setCut(true); setView('engine', 2); rig.to(def.spark ? at(...def.spark) : lift(at(def.pistons, 5, 9, d * 1.55), 0.16), 2); run('idle'); setSlow(90); }, () => { setCut(true); setView('drive', 2.2); run('drive'); setSlow(60); }, () => { setView('exterior', 2); const p = rig.fit(def.box, -48, 6, 28, 0.84, 0.6); rig.to(p, 2.2); run('drive'); setSlow(1); }];
    S[k]?.(); const g = rig.goal(); st.ref = g.d; st.home = g.t.slice(); st.flight = true;
  }
  function noteZoom(x, y) { const t = performance.now(); if (car && !st.loading && t - zoomAt > 350) follow(x, y); zoomAt = t; }
  function zoomBy(k) { if (!car) return; const r = canvas.getBoundingClientRect(); noteZoom(r.left + r.width / 2, r.top + r.height / 2); const p = rig.goal(); p.d = clamp(p.d * k, 140, 16000); rig.to(p, 0.4); }
  function zoomOpens() {
    if (st.flight && !rig.busy) st.flight = false; if (st.flight || st.view === 'cabin') { st.deep = 0; return false; }
    const d = camera.position.distanceTo(controls.target); if (!st.zoomOpen) { if (d > st.ref) { st.zoomOpen = true; } return false; }
    const e = st.manual || 0; st.expTo = Math.max(e, openAmount(st.ref, d)); st.deep = st.view === 'engine' ? 0 : openAmount(st.ref, d, 2.4, 4.6); return true;
  }

  // ------------------------------------------------------------------ views
  const VIEW = () => ({
    exterior: { p: rig.fit(def.box, def.viewAz || 40, 8, 28, 0.84, 0.62), s: { shell: 0, chassis: 0, driveline: 0, engine: 0, ghost: 0 } }, xray: { p: rig.fit(def.box, 24, 14, 28, st.labels ? 0.66 : 0.84, 0.66), s: { shell: 1, chassis: 0, driveline: 0, engine: 0, ghost: 1 } },
    engine: { p: rig.fit(def.engineBox, def.rear ? -30 : 24, 12, 26, st.labels ? 0.5 : 0.74, 0.6), s: { shell: 1, chassis: 1, driveline: 1, engine: 0, ghost: 0 } }, drive: { p: rig.fit(driveBox(), 20, 16, 26, st.labels ? 0.74 : 0.86, 0.66), s: { shell: 1, chassis: 1, driveline: 0, engine: 0, ghost: 0 } },
    cabin: { p: (() => { const c = def.cabin, v = [0, 1, 2].map((i) => c.eye[i] - c.at[i]), d = Math.hypot(...v); return { t: c.at, az: (Math.atan2(-v[0], -v[1]) * 180) / Math.PI, el: (Math.asin(v[2] / d) * 180) / Math.PI, d, fov: c.fov }; })(), s: { shell: 0, chassis: 0, driveline: 0, engine: 0, ghost: 0 } },
  });
  function setView(v, dur = 1.5) { if (!car) return; st.view = v; for (const r of reg.parts) r.exposed = v !== 'drive' || r.p.cat === 'driveline'; const q = VIEW()[v]; Object.assign(goal, q.s); if (dur <= 0.02) { rig.put(q.p); Object.assign(mix, q.s); } else rig.to(q.p, dur); if (v === 'engine' || v === 'drive' || v === 'xray') { if (sim.s.mode === 'idle' && v !== 'engine') run('drive'); } st.expTo = 0; st.manual = 0; st.deep = 0; st.zoomOpen = true; st.follow = null; st.ref = q.p.d; st.home = q.p.t.slice(); st.flight = dur > 0.02; E.view.set(v); viewport(); }
  function setCut(on) { st.cut = on; E.cut.set(on); car?.setCutaway(on); } function setLabels(on) { st.labels = on; E.lab.set(on); } function setSlow(v) { st.slow = v; if (sim) sim.s.slow = v; E.time.set(v); }
  function setDoors(on) { st.doors = !!on; E.doors.set(st.doors); if (on) { if (sim.s.mode !== 'idle') run('idle'); if (st.view !== 'exterior' && st.view !== 'cabin') setView('exterior', 1.5); st.expTo = 0; } window.dispatchEvent(new CustomEvent('garage:doors', { detail: st.doors })); }
  function run(m) { sim.setMode(m); E.run.set(m); } // the accelerator: in neutral it revs the engine, in gear it drives the car. Works in every view.
  function rev(on) {
    if (!sim || st.revving === on) return; st.revving = on; const s = sim.s, inGear = s.gear > 0 || s.shift > 0 || (s.mode === 'manual' && sim.want > 0); E.rev.setAttribute('aria-pressed', String(on));
    if (on) { s.brake = 0; if (inGear) { if (s.mode !== 'manual') { sim.setMode('manual'); E.run.set('manual'); } } else if (s.mode !== 'rev') sim.setMode('rev'); }
    sim.setPedal(on ? 1 : 0); if (!on && !inGear) setTimeout(() => { if (!st.revving && sim.s.mode === 'rev') run('idle'); }, 1600);
  }
  function brake(on) { if (!sim) return; const s = sim.s; if (s.mode === 'drive') { sim.setMode('manual'); E.run.set('manual'); } if (s.mode === 'manual') { s.brake = on ? 0.7 : 0; if (on) sim.setPedal(0); } }
  async function setSound(on) { try { localStorage.setItem('atelier.sound', on ? 'on' : 'off'); } catch { /* ignore */ } E.sound.set(on); try { await sound.toggle(on); } catch (e) { console.warn('[sound]', e.message); E.sound.set(false); } }
  function openPicker(on) { E.pick.hidden = !on; if (on) (E.cards.querySelector('[aria-current="true"]') || E.cards.firstElementChild)?.focus({ preventScroll: true }); }

  // ------------------------------------------------------------------ wallpaper session
  function startShow() { show = buildShow(def, rig, camera.aspect); st.aspect = camera.aspect; }
  function goWall() { if (!car || st.mode === 'wall') return; st.session = true; st.mode = 'wall'; select(null); openPicker(false); E.root.classList.add('bare'); controls.enabled = false; st.lead = { t: 0, a: rig.read(), m: { ...mix } }; startShow(); viewport(); docEl.classList.add('nocursor'); }
  function wake() { if (st.mode !== 'wall') return; st.mode = 'ui'; st.wokeAt = performance.now(); E.root.classList.remove('bare'); E.cap.classList.remove('on'); docEl.classList.remove('nocursor'); controls.enabled = true; const m = mix; const v = m.shell < 0.5 ? 'exterior' : m.ghost > 0.4 ? 'xray' : m.driveline < 0.5 ? 'drive' : 'engine'; setSlow(st.slow); setCut(st.cut); setView(v, 1.5); viewport(); }
  function power() { if (host) { host.close(); return; } st.off = !st.off; docEl.classList.toggle('garage-off', st.off); }
  function input(e) {
    if (!st.active) return; st.lastInput = performance.now(); if (st.off) { if (e.type === 'pointerdown' || e.key === 'p' || e.key === 'P') power(); return; }
    if (st.mode === 'wall') { if (e.type === 'keydown' && (e.repeat || /^(Shift|Control|Alt|Meta)/.test(e.key))) return; if (e.type !== 'pointerdown') { e.preventDefault(); e.stopPropagation(); } wake(); return; }
    if (e.type === 'wheel' && performance.now() - st.wokeAt < 450) { e.preventDefault(); e.stopPropagation(); } else if (e.type === 'wheel' && e.target === canvas) { if (e.deltaY > 0 && zoomedOut()) { e.preventDefault(); e.stopPropagation(); return; } noteZoom(e.clientX, e.clientY); }
  }
  for (const n of ['pointerdown', 'wheel', 'keydown']) window.addEventListener(n, input, { capture: true, passive: false });
  window.addEventListener('pointermove', (e) => { if (st.active && (e.buttons || !host)) st.lastInput = performance.now(); if (st.active && st.mode === 'wall') { docEl.classList.remove('nocursor'); clearTimeout(st.cur); st.cur = setTimeout(() => { if (st.active && st.mode === 'wall') docEl.classList.add('nocursor'); }, 2000); } }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { if (st.active && st.mode === 'ui') down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  window.addEventListener('pointerup', (e) => { const d = down; down = null; if (!d || !st.active || st.mode !== 'ui' || e.target !== canvas || performance.now() - st.wokeAt < 500) return; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6 && performance.now() - d.t < 600) select(pickAt(e.clientX, e.clientY)); });
  window.addEventListener('keydown', (e) => {
    if (!st.active || st.mode !== 'ui' || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return; if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button')) return; const k = e.key.toLowerCase(), V = { 1: 'exterior', 2: 'xray', 3: 'engine', 4: 'drive', 5: 'cabin' };
    if (V[k]) setView(V[k]); else if (k === 'c') setCut(!st.cut); else if (k === 'l') setLabels(!st.labels); else if (k === 'o') setDoors(!st.doors); else if (k === 'e') { st.zoomOpen = false; st.expTo = st.exp > 0.5 ? 0 : 1; } else if (k === 'd') run(sim.s.mode === 'drive' ? 'idle' : 'drive'); else if (k === 'r') { if (!e.repeat) rev(true); } else if (k === 'g') { if (onLeave) onLeave(); else openPicker(E.pick.hidden); } else if (k === 'm') setSound(!sound.on); else if (k === 'arrowup') { if (!e.repeat) rev(true); } else if (k === 'arrowdown') { if (!e.repeat) brake(true); } else if (k === 'b') onWatches(); else if (k === ' ') goWall(); else if (k === 'p') power(); else if (k === 'arrowright' && e.target.type !== 'range') sim.shift(1); else if (k === 'arrowleft' && e.target.type !== 'range') sim.shift(-1); else if (k === '+' || k === '=') zoomBy(0.8); else if (k === '-') zoomBy(1.25); else if (k === '0') setView(st.view, 0.9); else if (k === 'escape') { if (!E.pick.hidden) openPicker(false); else if (st.sel) select(null); else if (onLeave) onLeave(); else if (st.session) goWall(); } else return; e.preventDefault();
  });
  window.addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); if (k === 'r' || k === 'arrowup') rev(false); if (k === 'arrowdown') brake(false); });
  function resize() { camera.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight); camera.updateProjectionMatrix(); viewport(); if (st.active && st.mode === 'ui' && car && !rig.busy) setView(st.view, 0.5); }
  window.addEventListener('resize', () => { if (st.active) setTimeout(resize, 30); });

  // ------------------------------------------------------------------ frame
  let shAcc = 1, hudAcc = 1, capId = null;
  // Quality follows the machine, but the picture always keeps at least the screen's own resolution: a sharp
  // image at fewer frames beats a blurred one. What goes first is extra smoothing, then the floor reflection.
  const Q = { q: 0, n: 0, L: [], hold: 3, good: 0, tried: 0 }, STEP = [{ over: 2, refl: 1 }, { over: 1.35, refl: 2 }, { over: 1, refl: 2 }, { over: 1, refl: 4 }, { over: 1, refl: 0 }];
  function quality(dt) {
    const dpr = window.devicePixelRatio || 1, native = (canvas.clientWidth * canvas.clientHeight * dpr * dpr) / 1e6, mp = Math.min(Math.max(native * STEP[Q.q].over, native), 14.8); if (stage.setPixelBudget && Math.abs(stage.pixelBudget - mp) > 0.01) stage.setPixelBudget(mp); if (window.__carQuality !== undefined) { Q.q = window.__carQuality; return; }
    if (dt <= 0 || dt > 0.25 || st.loading) { Q.L.length = 0; Q.hold = 1; return; } if ((Q.hold -= dt) > 0) return; Q.L.push(dt); if (Q.L.length < 60) return;
    const mid = Q.L.sort((x, y) => x - y)[30], want = (st.frameMin || 0) > 20 ? 1 / 30 : 1 / 60; Q.L.length = 0; // the median ignores single hiccups
    if (mid > want * 1.45 && Q.q < STEP.length - 1) { Q.q++; Q.hold = 1.5; Q.good = 0; } else if (mid < want * 1.12 && Q.q > 0 && ++Q.good > 12 + Q.tried * 30) { Q.q--; Q.good = 0; Q.tried++; Q.hold = 1.5; }
  }
  let reflN = 0;
  function frame(dt) {
    if (!car || st.off) return; quality(dt); dt = Math.min(dt, 0.1); const s = sim.s; let labelsOn = st.labels, cap = null;
    if (st.mode === 'wall') {
      if (Math.abs(st.aspect - camera.aspect) > 0.02) startShow(); st.showT += dt; const q = show.at(st.showT); let pose = q.pose; Object.assign(goal, { shell: q.s.shell, chassis: q.s.chassis, driveline: q.s.driveline, engine: q.s.engine, ghost: q.s.ghost }); let ee = q.s.exEng;
      if (st.lead) { st.lead.t += dt; const k = ease(Math.min(1, st.lead.t / 2)); pose = rig.mix(st.lead.a, q.pose, k); for (const n of ['shell', 'chassis', 'driveline', 'engine', 'ghost']) goal[n] = st.lead.m[n] + (goal[n] - st.lead.m[n]) * k; ee = st.lead.m.exEng + (ee - st.lead.m.exEng) * k; mix.exCar *= 1 - k; if (k >= 1) st.lead = null; }
      rig.put(pose); for (const n of ['shell', 'chassis', 'driveline', 'engine', 'ghost']) mix[n] = goal[n]; mix.exEng = ee; if (car.cut !== q.s.cut) car.setCutaway(q.s.cut); if (s.mode !== q.s.mode) sim.setMode(q.s.mode); s.slow = q.s.slow; labelsOn = (st.wallLabels ?? true) && q.s.labels; cap = q.s.cap;
    } else {
      if (!rig.update(dt)) controls.update(); const k = 1 - Math.exp(-dt * 4.2); for (const n of ['shell', 'chassis', 'driveline', 'engine', 'ghost']) { mix[n] += (goal[n] - mix[n]) * k; if (Math.abs(goal[n] - mix[n]) < 0.004) mix[n] = goal[n]; }
      const er = zoomOpens() ? 1.6 : 0.75; if (Math.abs(st.expTo - st.exp) > 0.001) { st.exp += clamp(st.expTo - st.exp, -dt * er, dt * er); E.explode.value = String(Math.round(st.exp * 100)); } setText(E.exv, `${Math.round(st.exp * 100)}%`); const eng = st.view === 'engine'; mix.exEng += ((eng ? st.exp : st.deep) - mix.exEng) * Math.min(1, dt * 12); mix.exCar += ((eng ? 0 : st.exp) - mix.exCar) * Math.min(1, dt * 12);
    }
    sim.step(dt); sound.update(s, st.mode !== 'ui'); if (st.revving && s.mode === 'manual' && s.gear > 0 && s.gear < sim.top && !(s.shift > 0)) { st.lim = s.limiter ? (st.lim || 0) + dt : Math.max(0, (st.lim || 0) - dt * 0.5); if (st.lim > 0.35) { st.lim = 0; sim.shift(1); } } s.gearText = s.gear > 0 ? String(s.gear) : s.gear < 0 ? 'R' : 'N';
    // hidden machinery costs nothing: skip it while the closed body covers it
    const open = mix.shell > 0.01 || mix.exCar > 0.02 || def.engineVisible; for (const p of car.list) { const h2 = !open && (p.section === 'engine' || p.section === 'driveline'); if (p.hide !== h2) { p.hide = h2; car.dirty = true; } } if (car.setMix(mix) || car.dirty) { car.applyVisible(); car.dirty = false; shAcc = 1; }
    if (open) { kin.update({ theta: s.crank, throttle: s.throttle, vvtIn: s.vvtIn, vvtEx: s.vvtEx, boost: s.boost, boost2: s.boost2, seq: s.seq, rpm: s.rpm, dt }); drive.update(s); }
    def.spec.move?.(drive.spin, s, dt); // moving body parts, such as pop-up lamps
    if (mix.chassis < 0.99) { // the body squats and dives on its springs while the wheels stay on the ground
      const a = (s.pitch * Math.PI) / 180, xc = def.spec.chassis.wheelbase * 0.5; sway.rotation.z = -a; sway.position.set(xc - xc * Math.cos(a) , xc * Math.sin(a), 0); const hv = {}; for (const [id, c] of Object.entries(def.spec.chassis.corners)) hv[id] = -(xc - c.at[0]) * Math.sin(a); s.steer += ((st.steer || 0) - s.steer) * Math.min(1, dt * 4); chass.update(s, s.steer, hv);
    }
    if (mix.exEng !== car.xe || mix.exCar !== car.xc) { car.xe = mix.exEng; car.xc = mix.exCar; const was = car.xo || 0, now = Math.max(mix.exCar, mix.exEng), back = st.mode === 'ui' && st.zoomOpen && !st.flight && st.home && now < was; car.xo = now; const fp = st.mode === 'ui' && !back && st.follow; if (back) { const T = controls.target, k = (was - now) / was; rig.shift((st.home[0] - T.x) * k, (st.home[1] + T.z) * k, (st.home[2] - T.y) * k); } if (fp) _f.copy(fp.object.position); car.setExplode(mix.exCar, mix.exEng); if (fp) { _f.subVectors(fp.object.position, _f); rig.shift(_f.x, _f.y, _f.z); } reg.explode = Math.max(mix.exCar, mix.exEng); shAcc = 1; }
    fx.set(open && car.cut && mix.engine < 0.5 && mix.exEng < 0.25, 1 - mix.exEng * 4); fx.update(s); gauges.update(dt, s); mats.lamps(1);
    floor.set({ op: clamp(1 - Math.min(mix.shell, mix.chassis) * 1.02, 0, 1) }); studio.key.shadow.intensity = clamp((0.9 - mix.chassis) * 5, 0, 1); /* castShadow itself stays on: switching it rebuilds every program */
    { // the doors close by themselves when the car drives off, comes apart or is looked through
      const ok = st.mode === 'ui' && s.v < 0.3 && s.gear === 0 && !(s.shift > 0) && mix.exCar < 0.01 && st.expTo < 0.01 && (st.view === 'exterior' || st.view === 'cabin'); if (st.doors && !ok) setDoors(false); const to = st.doors ? 1 : 0;
      const was = car.dk || 0; car.dk = was + clamp(to - was, -dt / (mix.exCar > 0.01 ? 0.3 : 1.1), dt / 1.5); if (car.dk !== was) { car.setDoors(ease(car.dk), def.hinge); shAcc = 1; }
    }
    // interface
    labels.setEnabled(labelsOn && !(st.mode === 'ui' && storyOn() && Math.max(mix.exCar, mix.exEng) < 0.2 && !st.sel) && (mix.shell > 0.4 || mix.exCar > 0.3 || st.view !== 'exterior' || !!st.sel) && !(st.mode === 'ui' && st.view === 'cabin' && !st.sel)); labels.setFilter(wanted); labels.frame(dt, s);
    if (cap !== capId) { capId = cap; const p = cap && (car.parts.get(cap)); if (p) { setText(E.capN, p.name); setText(E.capD, firstSentence(p.desc)); } E.cap.classList.toggle('on', !!p); }
    hudAcc += dt; if (hudAcc > 0.05 && st.mode === 'ui') { hudAcc = 0; setText(E.rpm, fmtInt(Math.round(s.rpm / 10) * 10)); setText(E.gear, s.gearText); setText(E.kmh, String(Math.round(s.km))); E.fill.style.transform = `scaleX(${clamp(s.rpm / (def.spec.engine.limiter * 1.04), 0, 1).toFixed(3)})`; setText(E.slow, s.slow <= 1 ? 'Shown at true speed' : `Shown at 1/${Math.round(s.slow)} speed`); const o = def.spec.engine.order; for (let k = 0; k < o.length; k++) { const a = kin.m.stroke(kin.m.cyl[o[k]], s.crank).a, v = a < 110 ? 1 - a / 110 : 0, q = Math.round(v * 8) / 8, el = E.fire.children[k]; if (el.__v !== q) { el.__v = q; el.style.background = q ? `rgba(255,140,60,${q})` : ''; el.style.color = q > 0.4 ? '#120a04' : ''; } } }
    shAcc += dt; if (mix.chassis < 0.9 && shAcc > 0.12) { shAcc = 0; studio.key.shadow.needsUpdate = true; }
    if (st.session && st.mode === 'ui' && st.idleMs < Infinity && performance.now() - st.lastInput > st.idleMs) goWall();
    // draw
    renderer.shadowMap.autoUpdate = true; renderer.clippingPlanes = []; const rf = STEP[Q.q].refl; floor.set({ k: rf ? 0.55 : 0 }); if (floor.mesh.visible && rf && ++reflN % rf === 0) floor.render(scene, camera); renderer.render(scene, camera);
  }
  return {
    step, setDoors, E, get active() { return st.active; }, st, get car() { return car; }, get sound() { return sound; }, rev, brake, setSound, get sim() { return sim; }, get kin() { return kin; }, mix, frame, load, setView, select, goWall, wake, run, setCut, setSlow, get rig() { return rig; }, get camera() { return camera; }, get mats() { return mats; }, get studio() { return studio; }, get floor() { return floor; },
    frameInterval() { const v = st.off || document.hidden ? Infinity : st.fps30 || (st.mode === 'wall' && !st.fps60 && performance.now() - st.lastInput > 20000) ? 33 : 0; st.frameMin = v; return v; }, get quality() { return Q.q; },
    // the pose a car is first shown in, so the room's camera can end its walk exactly there
    poseOf(d, aspect) { boot(); camera.aspect = aspect; camera.updateProjectionMatrix(); return rig.fit(d.box, d.viewAz || 40, 8, 28, 0.84, 0.62); }, get pose() { return rig?.read(); }, get def() { return def; },
    async open(id, { wallpaper = false, still = false, cover = null } = {}) {
      const o = options?.(); if (o) Object.assign(st, { session: o.session, idleMs: o.idleMs, fps30: o.fps30, fps60: o.fps60, wallLabels: o.labels }); boot(); st.still = still; st.cover = cover; if (still) st.view = 'exterior'; st.active = true; st.saved = { theme: docEl.getAttribute('data-theme'), css: docEl.style.cssText, tm: renderer.toneMapping }; docEl.classList.add('garage-on'); E.root.hidden = false; renderer.toneMapping = THREE.NeutralToneMapping; resize(); let k = id; try { k = k || localStorage.getItem(KEY); } catch { /* ignore */ }
      if (wallpaper) { st.mode = 'wall'; st.session = true; E.root.classList.add('bare'); } else { st.mode = 'ui'; E.root.classList.remove('bare'); } st.lastInput = performance.now(); await load(getCar(k).id); if (still && car) { setView('exterior', 0.01); } st.still = false; st.cover = null; controls.enabled = st.mode === 'ui'; if (def && car) applyTheme(); window.dispatchEvent(new CustomEvent('garage:ready'));
    },
    close() { st.active = false; sound.toggle(false); E.sound.set(false); docEl.classList.remove('garage-on', 'nocursor'); E.root.hidden = true; if (controls) controls.enabled = false; if (st.saved) { docEl.style.cssText = st.saved.css; if (st.saved.theme) docEl.setAttribute('data-theme', st.saved.theme); renderer.toneMapping = st.saved.tm; } },
    cars: CARS,
  };
}
