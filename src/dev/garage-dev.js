import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { decodePack } from '../garage/pack.js';
import { createCarMaterials } from '../garage/materials.js';
import { createStudio } from '../garage/studio.js';
import { Car } from '../garage/car.js';
import { createEngineKin } from '../garage/engine-kin.js';
import * as LFA from '../../cars/lfa/spec.mjs';
import * as R8 from '../../cars/r8/spec.mjs';
import * as C4S from '../../cars/c4s/spec.mjs';
import * as DBS from '../../cars/dbs/spec.mjs';
import * as F1 from '../../cars/f1/spec.mjs';
import * as RX7 from '../../cars/rx7/spec.mjs';
import { spinner } from '../garage/drive-kin.js';
const SPECS = { lfa: LFA, r8: R8, dbs: DBS, c4s: C4S, f1: F1, rx7: RX7 };

// Development viewer: ?pack=lfa.body,lfa.engine — drives screenshots through window.__g
const q = new URLSearchParams(location.search), el = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setPixelRatio(1);
el.appendChild(renderer.domElement);
const studio = createStudio(renderer, { mode: q.get('studio') || 'dark' }), { scene } = studio;
scene.background = new THREE.Color(q.get('bg') || '#2a2d32');
const mats = createCarMaterials(), car = new Car(mats); scene.add(car.root);
const persp = new THREE.PerspectiveCamera(28, 1, 10, 60000), orth = new THREE.OrthographicCamera(-1, 1, 1, -1, -20000, 20000);
let cam = persp; persp.position.set(-5200, 1500, 4200);
const ctl = new OrbitControls(persp, renderer.domElement); ctl.target.set(1300, 550, 0);
const floor = new THREE.Mesh(new THREE.CircleGeometry(6000, 64), new THREE.MeshStandardMaterial({ color: 0x1c1e21, roughness: 0.55 })); floor.rotation.x = -Math.PI / 2; floor.position.set(1300, 0, 0); floor.receiveShadow = true; scene.add(floor);
if (q.get('floor') === '0') floor.visible = false;
function size() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h); persp.aspect = w / h; persp.updateProjectionMatrix(); }
addEventListener('resize', size); size();
const hooks = [];
const render = () => { for (const f of hooks) f(); studio.key.shadow.needsUpdate = true; renderer.render(scene, cam); };
const wire = new THREE.MeshBasicMaterial({ color: 0x00ff66, wireframe: true });
window.__g = {
  THREE, car, mats, scene, studio, renderer, floor, hooks, persp, orth, ctl, render,
  // az 0 = looking at the left side (nose to the left), 90 = from the front? azimuth turns towards the nose
  cam(az, elv, dist, t = [1300, 0, 550], fov = 28) { const a = az * Math.PI / 180, e = elv * Math.PI / 180, T = new THREE.Vector3(t[0], t[2], -t[1]); persp.fov = fov; persp.near = Math.max(2, dist / 400); persp.far = dist * 6 + 20000; persp.updateProjectionMatrix(); persp.position.set(T.x - Math.sin(a) * Math.cos(e) * dist, T.y + Math.sin(e) * dist, T.z + Math.cos(a) * Math.cos(e) * dist); ctl.target.copy(T); persp.lookAt(T); cam = persp; render(); },
  // orthographic view: 'left' 'right' 'front' 'rear' 'top' 'bottom'; mm per pixel; centre (u, v) in mm
  ortho(view, mmpp, cu, cv) {
    const w = innerWidth * mmpp / 2, h = innerHeight * mmpp / 2; Object.assign(orth, { left: -w, right: w, top: h, bottom: -h }); orth.up.set(0, 1, 0);
    const D = 9000, V = { left: [[cu, cv, D], [cu, cv, 0]], right: [[cu, cv, -D], [cu, cv, 0]], front: [[-D, cv, -cu], [0, cv, -cu]], rear: [[D, cv, -cu], [0, cv, -cu]], top: [[cu, D, -cv], [cu, 0, -cv]], bottom: [[cu, -D, -cv], [cu, 0, -cv]] }[view];
    if (view === 'top') orth.up.set(0, 0, -1); if (view === 'bottom') orth.up.set(0, 0, -1);
    orth.position.set(...V[0]); orth.lookAt(...V[1]); orth.updateProjectionMatrix(); cam = orth; render();
  },
  wire(on) { scene.overrideMaterial = on ? wire : null; render(); },
  look(sel, look, o) { car.setLook(sel, look, o); render(); }, cut(on) { car.setCutaway(on); render(); }, explode(a, b) { car.setExplode(a, b); render(); },
  turn(node, deg, dx) { spinner(car)(node, deg, dx); render(); },
  parts: () => car.list.map((p) => p.id), stats: () => car.stats(),
};
(async () => {
  for (const name of (q.get('pack') || '').split(',').filter(Boolean)) {
    const r = await fetch(`/assets/cars/${name}.bin?${Date.now()}`); if (!r.ok) { console.error('missing pack', name); continue; }
    car.addPack(await decodePack(new Uint8Array(await r.arrayBuffer())), name.split('.')[1] || name);
  }
  for (const kv of (q.get('paint') || '').split(',').filter(Boolean)) mats.setPaint({ color: '#' + kv });
  const id = Object.keys(SPECS).find((k) => k === car.extra.engine); if (id) { const kin = createEngineKin(car, SPECS[id].engine); window.__g.kin = kin; window.__g.at = (theta, o = {}) => { kin.update({ theta, throttle: 0.6, ...o }); render(); }; kin.update({ theta: 0, throttle: 0 }); }
  render(); window.__ready = true;
  if (!q.has('static')) { let th = 0; renderer.setAnimationLoop(() => { ctl.update(); if (window.__g.kin) window.__g.kin.update({ theta: (th += 1.5), throttle: 0.6 }); render(); }); }
})();
