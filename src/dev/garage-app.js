import * as THREE from 'three';
import { createStage } from '../core/stage.js';
import { createGarage } from '../garage/index.js';
// the garage on its own, for development: ?car=lfa&wall
const q = new URLSearchParams(location.search), stage = createStage(document.getElementById('stage'));
document.body.insertAdjacentHTML('beforeend', '');
const g = createGarage({ stage, wall: q.has('wall') ? { view: 'cinematic', idleMs: 120000 } : null }); window.__garage = g;
window.__run = (s, dt = 1 / 60) => { const n = Math.round(s / dt); for (let k = 0; k < n; k++) g.frame(dt); };
g.open(q.get('car') || 'lfa', { wallpaper: q.has('wall') }).then(() => { window.__run(0.1); window.__ready = true; let last = 0; if (!q.has('static')) requestAnimationFrame(function f(t) { g.frame(last ? (t - last) / 1000 : 0); last = t; requestAnimationFrame(f); }); });

// fixed viewpoint for checks: overrides any running camera move
window.__look = (t, az, el, d, fov = 28, run = 0) => { __garage.rig.stop(); __garage.rig.put({ t, az, el, d, fov }); if (run) window.__run(run); __garage.rig.stop(); __garage.rig.put({ t, az, el, d, fov }); __garage.frame(0); };
window.__bare = (on = true) => { document.getElementById('garage').style.visibility = on ? 'hidden' : ''; };

// which part is drawn at a pixel (for checks)
window.__pick = (...xy) => { const R = new THREE.Raycaster(), c = __garage.camera, out = []; __garage.car.root.updateMatrixWorld(true); for (let k = 0; k < xy.length; k += 2) { R.setFromCamera(new THREE.Vector2((xy[k] / innerWidth) * 2 - 1, 1 - (xy[k + 1] / innerHeight) * 2), c); const L = []; __garage.car.root.traverseVisible((o) => { if (o.isMesh && !/^glass|^lens/.test(o.userData.mat || '')) L.push(o); }); const h = R.intersectObjects(L, false).slice(0, 2); out.push(xy[k] + ',' + xy[k + 1] + ' ' + (h.map((q) => `${q.object.userData.partId}/${q.object.userData.mat} @${[q.point.x, -q.point.z, q.point.y].map((v) => v.toFixed(0))}`).join(' > ') || 'nothing')); } const e = document.createElement('pre'); e.textContent = out.join('\n'); e.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;color:#ff0;background:#000;font:15px monospace;margin:0'; document.querySelectorAll('pre').forEach((x) => x.remove()); document.body.append(e); };
