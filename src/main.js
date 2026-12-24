import * as THREE from 'three';
import { createStage } from './core/stage.js';
import { createMaterials, textTexture, planarUV } from './core/materials.js';
import { createKinematics } from './core/kinematics.js';
import { createRegistry, collectResources, disposeResources } from './core/registry.js';
import * as gear from './geom/gear.js';
import { WATCHES, getWatch, DEFAULT_WATCH } from './watches/index.js';
import { createUI } from './ui/ui.js';
import { createWatchBox } from './box/box.js';
import { createGarage } from './garage/index.js';
import { CARS } from './garage/cars.js';
import { createRoom, holdFrame } from './room/index.js';
import { createStory } from './ui/story.js';
import { CAR_STORY, CAR_LABELS, watchStory } from './ui/stories.js';
import { h } from './ui/util.js';

const STORE_KEY = 'watch.current';
const COLLECTION_KEY = 'atelier.place'; // where the wallpaper starts: 'cars' (one car), 'watches' (one watch), else the garage room

async function loadFonts() {
  const faces = ['300 40px Jost', '400 40px Jost', '500 40px Jost', '600 40px Jost', '400 20px "JetBrains Mono"', '500 20px "JetBrains Mono"'];
  try {
    await Promise.race([
      Promise.all(faces.map((f) => document.fonts.load(f))),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch { /* fall back to system fonts */ }
}

// Which watch to show first: URL token (#…w-<id> / ?watch=<id>), then the watch
// chosen last time (the "watch of the day"), then the default.
function initialWatchId() {
  try {
    const q = new URLSearchParams(location.search).get('watch');
    if (q && WATCHES.some((w) => w.id === q)) return q;
    const tok = location.hash.replace('#', '').split('.').find((t) => t.startsWith('w-'));
    if (tok && WATCHES.some((w) => w.id === tok.slice(2))) return tok.slice(2);
  } catch { /* ignore */ }
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved && WATCHES.some((w) => w.id === saved)) return saved;
  } catch { /* storage unavailable */ }
  return DEFAULT_WATCH;
}

// Cars instead of a watch: URL token (#…c-<id>, .cars / .watches, or ?car=<id>), then the last choice.
// → null (watches), or a car id ('' = the last car)
function initialCar() {
  try {
    const q = new URLSearchParams(location.search).get('car');
    if (q !== null) return CARS.some((c) => c.id === q) ? q : '';
    const T = location.hash.toLowerCase().replace('#', '').split('.'), t = T.find((k) => k.startsWith('c-'));
    if (t && CARS.some((c) => c.id === t.slice(2))) return t.slice(2);
    if (T.includes('cars')) return ''; if (T.includes('watches') || T.some((k) => k.startsWith('w-')) || new URLSearchParams(location.search).has('watch')) return null;
    if (T.includes('room')) return 'room'; const p = localStorage.getItem(COLLECTION_KEY); return p === 'cars' ? '' : p === 'watches' ? null : 'room';
  } catch { return 'room'; }
}

async function start() {
  await loadFonts();
  const stage = createStage(document.getElementById('stage'));
  const M = createMaterials();
  const shared = new Set(Object.values(M).filter((m) => m && m.isMaterial));
  const first = getWatch(initialWatchId());
  const kin = createKinematics(first.spec);
  const reg = createRegistry();
  const ctx = {
    THREE, spec: first.spec, watch: first, watches: WATCHES, M, reg, root: stage.root,
    gear, textTexture, planarUV, stage, kin, lite: false, sharedMaterials: shared,
  };

  // Build a watch into the main scene (the registry and kinematics objects stay the
  // same, so everything holding them keeps working).
  function buildWatch(w) {
    reg.clear(shared);
    // anything a builder added outside a registered part
    const geos = new Set(), mats = new Set(), texs = new Set();
    for (const child of [...stage.root.children]) {
      stage.root.remove(child);
      collectResources(child, geos, mats, texs);
    }
    disposeResources(geos, mats, texs, shared);
    ctx.watch = w;
    ctx.spec = w.spec;
    kin.configure(w.spec);
    reg.setExplode(0);
    for (const [name, build] of w.builders) {
      try { build(ctx); } catch (e) { console.error(`[build:${w.id}:${name}]`, e); }
    }
    stage.root.updateMatrixWorld(true);
  }

  function selectWatch(id, { persist = true } = {}) {
    const w = getWatch(id);
    if (persist) { try { localStorage.setItem(STORE_KEY, w.id); } catch { /* ignore */ } }
    if (w === ctx.watch && reg.parts.length) return w;
    buildWatch(w);
    ui.onWatchChanged?.(w);
    return w;
  }
  ctx.selectWatch = selectWatch;

  buildWatch(first);
  const ui = createUI(ctx);
  ctx.ui = ui;
  ui.onWatchChanged?.(first);

  // The watch box ("watch of the day" picker). It renders over the main scene while open.
  const box = createWatchBox(ctx, {
    watches: WATCHES,
    current: () => ctx.watch.id,
    onPick: (id) => selectWatch(id),
    background: () => { if (!room.active) return false; room.draw(); return true; },
  });
  ctx.box = box;

  // The garage: the cars, with their own scene and interface on the same canvas.
  const remember = (v) => { try { localStorage.setItem(COLLECTION_KEY, v); } catch { /* ignore */ } };
  const garage = createGarage({
    stage, options: () => ui.options,
    host: typeof window.wallpaperHost?.close === 'function' ? window.wallpaperHost : null,
    onWatches: () => { ctx.closeGarage(); ui.wake(); ctx.watchStory(); },
    onLeave: () => ctx.openRoom('car'),
    storyOn: () => story.on,
    onLoaded: (d) => { if (garage.active) ctx.carStory(d); },
  });
  ctx.garage = garage;
  ctx.closeGarage = () => { remember('watches'); garage.close(); window.dispatchEvent(new Event('garage:close')); };
  ctx.openGarage = async ({ id, wallpaper = false } = {}) => {
    if (garage.active || box.active) return;
    const ready = garage.open(id, { wallpaper });
    window.dispatchEvent(new Event('garage:open'));
    try { await ready; remember('cars'); } catch (e) {
      console.error('[garage]', e); garage.close(); window.dispatchEvent(new Event('garage:close')); ui.toast('The car data was not found next to this page.');
    }
  };

  // ------------------------------------------------------------------ the garage room: where you choose
  const canvas = stage.renderer.domElement, says = (n) => window.dispatchEvent(new Event(n));
  const hold = (paint) => { paint(); return holdFrame(canvas); }; // the canvas must be copied in the same turn it was drawn
  let moving = false;
  const toCar = async (id) => { // the parked car is on screen, exactly where the real one will appear
    moving = true;
    try { await garage.open(id, { still: true, cover: () => room.draw() }); const v = hold(() => room.draw()); room.close(); says('room:close'); says('garage:open'); moving = false; garage.frame(0); v.release(1000); remember('cars'); if (soundWanted()) garage.setSound(true); }
    catch (e) { moving = false; garage.close(); throw e; }
  };
  toCar.pose = (d, aspect) => garage.poseOf(d, aspect);
  const soundWanted = () => { try { return localStorage.getItem('atelier.sound') !== 'off'; } catch { return true; } };
  const room = createRoom({
    stage, watches: WATCHES.length, options: () => ui.options, host: typeof window.wallpaperHost?.close === 'function' ? window.wallpaperHost : null, onCar: toCar,
    onEnter: (id) => { if (id !== 'bench' && soundWanted()) garage.sound.prime(); },
    onBench: async () => { room.suspend(true); box.open(); if (!box.active) { room.suspend(false); throw new Error('the watch box did not open'); } },
  });
  ctx.room = room;
  window.addEventListener('watchbox:close', (e) => {
    if (!room.active) { if (e.detail?.picked) ctx.watchStory(); return; }
    if (e.detail?.picked) { room.close(); says('room:close'); ui.wake(); remember('watches'); ctx.watchStory(); } else { room.suspend(false); room.home(); }
  });
  ctx.openRoom = async (from = null, { wallpaper = false } = {}) => {
    if (room.active || moving || box.active) return; moving = true;
    try {
      const car = from === 'car' && garage.active ? { id: garage.def.id, pose: garage.pose } : null; if (!room.ready && from) await room.prepare();
      const v = from ? hold(() => { if (garage.active) garage.frame(0); else stage.render(); }) : null; if (garage.active) { garage.close(); says('garage:close'); }
      const ready = room.open({ wallpaper, from: car || (from ? 'bench' : null) }); story.set(null); says('room:open'); moving = false; if (v) { room.frame(0); v.release(800); } remember('room'); await ready;
    } catch (e) { moving = false; console.error('[room]', e); if (room.active) { room.close(); says('room:close'); } ui.toast('The garage could not be opened.'); }
  };

  // ------------------------------------------------------------------ the story strip
  const story = createStory(); ctx.story = story;
  const holdBtn = (label, title, on) => { const b = h('button', { type: 'button', title }, label); const off = () => on(false); b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); on(true); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, off); return b; };
  ctx.carStory = (d) => { const S = CAR_STORY[d.id]; if (!S) { story.set(null); return; } const snd = h('button', { type: 'button', title: 'Engine sound (M)', 'aria-pressed': String(garage.sound.on), onclick: () => { garage.setSound(!garage.sound.on); } }, 'Sound'); ctx.soundBtn = snd; const dr = h('button', { type: 'button', title: 'Open or close the doors (O)', 'aria-pressed': 'false', onclick: () => garage.setDoors(!garage.st.doors) }, 'Doors'); ctx.doorsBtn = dr;
    story.set({ steps: S.map(([title, text], k) => ({ label: CAR_LABELS[k], title, text, go: () => garage.step(k) })), tools: [holdBtn('Accelerate', 'Hold to rev, or to drive when in gear (↑)', (v) => garage.rev(v)), dr, snd], leave: () => ctx.openRoom('car') }); };
  ctx.watchStory = () => { const w = ctx.watch, part = (ids) => { for (const id of ids) { const p = reg.byId.get(id); if (p) return p; } return null; }; story.set({ steps: watchStory(w, part).map((s) => ({ ...s, go: () => ui.step(s) })), leave: () => ctx.openRoom('bench') }); };
  window.addEventListener('keydown', (e) => { if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'n' || e.key === 'N') && story.on) story.next(e.shiftKey ? -1 : 1); });

  document.getElementById('garage-btn')?.addEventListener('click', () => ctx.openRoom('bench'));
  window.addEventListener('garage:doors', (e) => ctx.doorsBtn?.setAttribute('aria-pressed', String(!!e.detail)));
  const start0 = initialCar();
  if (start0 === 'room') ctx.openRoom(null, { wallpaper: ui.options.wall }); else if (start0 !== null) ctx.openGarage({ id: start0 || undefined, wallpaper: ui.options.wall }); else ctx.watchStory();
  window.__watch = { ctx, ui, box, selectWatch, garage, room, story }; // handy for debugging in the console

  // Apparent gravity for the automatic rotor: the camera's "down" seen in the watch's
  // own frame, plus a swing impulse whenever the watch is turned quickly.
  const _down = new THREE.Vector3();
  const _inv = new THREE.Quaternion();
  let lastAz = null;
  function feedRotor(dt) {
    _inv.copy(stage.root.quaternion).invert();
    _down.set(0, -1, 0).applyQuaternion(stage.camera.quaternion).applyQuaternion(_inv);
    kin.setGravity(_down.x, _down.y);
    const p = stage.camera.position, t = stage.controls.target;
    const az = Math.atan2(p.x - t.x, p.z - t.z);
    if (lastAz !== null && dt > 0) {
      let d = az - lastAz;
      if (d > Math.PI) d -= 2 * Math.PI;
      if (d < -Math.PI) d += 2 * Math.PI;
      kin.addRotorImpulse(-d * 0.9);
    }
    lastAz = az;
  }

  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    // Lively pauses wallpapers behind fullscreen/maximised apps (pause events set
    // ui.paused); a hidden page needs no frames either. The clocks are absolute, so
    // everything is exactly right again on the next frame.
    if (document.hidden || ui.paused) { last = 0; return; }
    const minDt = room.active && !box.active ? room.frameInterval() : garage.active ? garage.frameInterval() : ui.frameInterval ? ui.frameInterval() : 0;
    if (minDt && t - last < minDt - 1) return;
    const dt = last ? (t - last) / 1000 : 0;
    last = t;
    tick(dt);
  }
  // Debug/testing: render frames by hand (the Browser pane throttles rAF while it is
  // hidden). __watch.step(n, dtSeconds) runs n full frames, ignoring the fps cap.
  window.__watch.step = (n = 1, dt = 1 / 60) => {
    for (let i = 0; i < n; i++) tick(dt);
    return n;
  };
  function tick(dt) {
    if (room.active && !box.active) { if (story.on) story.awake(false); room.frame(dt); return; }
    if (garage.active) { garage.frame(dt); story.awake(garage.st.mode === 'ui' && !garage.st.loading && !garage.st.off); ctx.soundBtn?.setAttribute('aria-pressed', String(garage.sound.on)); return; }
    if (box.active) {
      story.awake(false);
      box.update(dt);
      box.render();
      return;
    }
    feedRotor(dt);
    const state = kin.update();
    ui.beforeRender(state);
    reg.apply(state);
    stage.root.updateMatrixWorld(true);
    ui.afterApply(state);
    stage.render();
    ui.afterRender(state);
  }
  requestAnimationFrame(frame);
}

start();
