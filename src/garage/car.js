import * as THREE from 'three';
import { ghostMaterial } from './materials.js';

// A car on show: parts from one or more packs, their moving nodes and instanced sets, and how each
// part is drawn (solid, ghosted for X-ray, or hidden). Geometry is in the vehicle frame (z up); the
// root turns it into three.js' y-up world with the nose towards −X.

export class Car {
  constructor(mats) {
    this.mats = mats; this.root = new THREE.Group(); this.root.rotation.x = -Math.PI / 2;
    this.parts = new Map(); this.nodes = new Map(); this.insts = new Map(); this.geos = [];
    this.ghosts = new Map(); this.extra = {}; this.list = [];
  }
  // materials come in groups: the shell (body, glass, cabin) can fade away from the machinery
  addPack(pack, section = '') {
    const grp = section === 'body' || section === 'interior' ? 'shell' : section === 'chassis' ? 'chassis' : section === 'driveline' ? 'driveline' : 'engine';
    Object.assign(this.extra, pack.extra || {});
    for (const [k, d] of Object.entries(pack.extra?.decals || {})) if (!this.mats.map.has(`decal:${k}`)) this.mats.decal(k, d);
    this.geos.push(...pack.geos);
    for (const d of pack.parts) {
      const g = new THREE.Group(); g.name = d.id; this.root.add(g);
      const part = { ...d, section, object: g, meshes: [], look: 'solid', base: new THREE.Vector3(...(pack.extra?.offset || [0, 0, 0])) }; g.position.copy(part.base);
      const local = new Map();
      for (const n of d.nodes) {
        const o = new THREE.Group(); o.name = n.name; o.matrixAutoUpdate = false; o.matrix.fromArray(n.m); o.userData.rest = o.matrix.clone();
        (n.parent ? local.get(n.parent) : g).add(o); local.set(n.name, o); this.nodes.set(n.name, o);
      }
      const put = (o, mat, node) => { o.userData.partId = d.id; o.userData.mat = mat; o.castShadow = !/glass|lens|crystal|led|dark/i.test(mat); o.receiveShadow = true; o.userData.grp = grp; o.material = this.mats.get(mat, grp); (node ? local.get(node) : g).add(o); part.meshes.push(o); return o; };
      for (const m of d.meshes) { const o = put(new THREE.Mesh(pack.geos[m.g]), m.m, m.n); if (m.t) o.userData.tag = m.t; if (/^glass|^lens|crystal|tubeGlass/.test(m.m)) o.renderOrder = 10; }
      for (const s of d.insts) {
        const o = put(new THREE.InstancedMesh(pack.geos[s.g], null, s.mats.length), s.name === 'piston' ? 'pistonAlloy' : s.m, s.n), rest = s.mats.map((e) => new THREE.Matrix4().fromArray(e));
        rest.forEach((m, k) => o.setMatrixAt(k, m)); if (s.dyn) { o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.frustumCulled = false; }
        this.insts.set(s.name, { mesh: o, rest });
      }
      this.parts.set(d.id, part); this.list.push(part);
    }
    this.setCutaway(!!this.cut);
    return this;
  }
  ghost(color, k = 1) { const key = `${color}|${k}`; let m = this.ghosts.get(key); if (!m) { m = ghostMaterial(color, k); this.ghosts.set(key, m); } return m; }
  // look: 'solid' | 'ghost' | 'hidden'; sel: id, predicate or array of ids
  setLook(sel, look, { color = 0x9fc4e8, k = 1 } = {}) {
    const hit = typeof sel === 'function' ? sel : Array.isArray(sel) ? (p) => sel.includes(p.id) : (p) => p.id === sel || p.cat === sel || p.section === sel || sel === '*';
    for (const p of this.list) {
      if (!hit(p)) continue;
      p.look = look; p.object.visible = look !== 'hidden';
      for (const o of p.meshes) { if (look === 'ghost') { o.material = this.ghost(color, k); o.castShadow = false; o.renderOrder = 5; } else { o.material = this.mats.get(o.userData.mat, o.userData.grp); o.castShadow = !/glass|lens|crystal|led|dark/i.test(o.userData.mat); o.renderOrder = /^glass|^lens|crystal|tubeGlass/.test(o.userData.mat) ? 10 : 0; } }
    }
  }
  // X-ray twins: ghost copies of the shell's skin, drawn while the solid shell is faded
  buildGhosts() {
    if (this.twins) return; this.twins = []; const g = this.ghost(0x9fc4e8, 1);
    for (const p of this.list) { if (p.section !== 'body' && p.section !== 'interior') continue; for (const o of [...p.meshes]) { if (o.isInstancedMesh || !/^(paint|glass|frit|wheel|lens|gloss|leather|leather2|carbonStructure)/.test(o.userData.mat)) continue; const t = new THREE.Mesh(o.geometry, p.section === 'interior' ? this.ghost(0x7f93a8, 0.45) : g); t.renderOrder = 6; t.userData.partId = p.id; t.castShadow = false; t.visible = false; o.parent.add(t); this.twins.push(t); } }
  }
  // state: { shell, chassis, driveline, engine: 0 solid … 1 gone; ghost: 0..1 }
  setMix(m) {
    const cur = this.mix || (this.mix = {}); let vis = false;
    for (const k of ['shell', 'chassis', 'driveline', 'engine']) { const v = m[k] ?? 0; if (cur[k] === v) continue; cur[k] = v; this.mats.fade(k, v); vis = true; }
    const gh = m.ghost ?? 0; if (cur.ghost !== gh) { cur.ghost = gh; if (gh > 0) this.buildGhosts(); for (const g of this.ghosts.values()) g.uniforms.o.value = gh; vis = true; }
    if (!vis) return false;
    for (const p of this.list) { const k = p.section === 'body' || p.section === 'interior' ? 'shell' : p.section; const on = (cur[k] ?? 0) < 0.995; p.shown = on; for (const o of p.meshes) o.userData.off = !on; }
    if (this.twins) for (const t of this.twins) t.visible = gh > 0.004;
    this.applyVisible(); return true;
  }
  applyVisible() { for (const p of this.list) { const gh = this.mix?.ghost > 0.004 && (p.section === 'body' || p.section === 'interior'); p.object.visible = (p.shown !== false || gh) && !p.hide && !(this.cut && p.cutHide); } for (const p of this.list) for (const o of p.meshes) { const t = o.userData.tag; o.visible = !o.userData.off && !p.hide && (t === 'full' ? !this.cut : t === 'cut' ? !!this.cut : !(this.cut && p.cutHide)); } }
  // cutaway: castings carry a full and a sectioned mesh; parts marked cutHide step aside
  setCutaway(on) {
    this.cut = !!on; this.applyVisible();
  }
  // explode amounts 0..1 for the whole car and for the engine on its own
  setExplode(car = 0, eng = 0) {
    const e = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    this.split = eng ? e(Math.min(1, eng / 0.8)) : 0; // read by engine-kin for packs with extra.split
    for (const p of this.list) {
      let x = 0, y = 0, z = 0;
      if (p.explode && car) { const k = e(Math.min(1, Math.max(0, (car - (p.explode[3] || 0) * 0.45) / 0.55))); x += p.explode[0] * k; y += p.explode[1] * k; z += p.explode[2] * k; }
      if (p.engExplode && eng) { const k = e(Math.min(1, Math.max(0, (eng - (p.engExplode[3] || 0) * 0.45) / 0.55))); x += p.engExplode[0] * k; y += p.engExplode[1] * k; z += p.engExplode[2] * k; }
      p.object.position.set(x + p.base.x, y + p.base.y, z + p.base.z);
    }
    if (this.doorK) this.setDoors(this.doorK);
  }
  // Doors: everything mounted on a door swings about its hinge line, k = 0..1. `hinge` = a point on the line and
  // its direction for the right door (vehicle frame), and the opening angle in degrees; the left door mirrors it.
  setDoors(k, hinge = this.hinge) {
    this.hinge = hinge; this.doorK = k; const H = new THREE.Vector3(), U = new THREE.Vector3(), v = new THREE.Vector3();
    if (!this.doorParts) this.doorParts = this.list.map((p) => [p, /^(?:door|handle|window|mirror|door-trim)-([lr])$/.exec(p.id)?.[1]]).filter((q) => q[1]);
    if (k > 0 && !this.inner) { // the skins are one-sided: an open door shows its dark inner face
      const m = (this.innerM = new THREE.MeshStandardMaterial({ color: 0x121417, roughness: 0.82, side: THREE.BackSide })); this.inner = [];
      for (const [p] of this.doorParts) if (/^door-[lr]$/.test(p.id)) for (const o of p.meshes) if (/^paint/.test(o.userData.mat)) { const t = new THREE.Mesh(o.geometry, m); t.receiveShadow = true; t.userData = { partId: p.id, mat: 'dark' }; o.parent.add(t); this.inner.push(t); }
    }
    for (const t of this.inner || []) t.visible = k > 0;
    for (const [p, side] of this.doorParts) {
      const s = side === 'r' ? 1 : -1; if (!p.shut) p.shut = p.object.position.clone(); if (k === 0) { p.object.quaternion.identity(); if (p.swung) p.object.position.copy(p.shut); p.swung = false; continue; }
      p.swung = true; H.set(hinge.p[0], hinge.p[1] * s, hinge.p[2]); U.set(hinge.u[0], hinge.u[1] * s, hinge.u[2]).normalize(); p.object.quaternion.setFromAxisAngle(U, (s * k * hinge.deg * Math.PI) / 180);
      p.object.position.copy(H).sub(v.copy(H).applyQuaternion(p.object.quaternion)).add(p.shut);
    }
  }
  // centre of a part in the assembled car (vehicle frame), for labels and focusing
  centre(p) {
    if (p.c) return p.c; const b = new THREE.Box3(), t = new THREE.Box3(), M = new THREE.Matrix4(); if (p.anchor) { p.c = new THREE.Vector3(...p.anchor); }
    for (const o of p.meshes) { o.geometry.boundingBox || o.geometry.computeBoundingBox(); M.identity(); for (let q = o.parent; q && q !== p.object; q = q.parent) M.premultiply(q.userData.rest || q.matrix); if (o.isInstancedMesh) { const r = this.instRest(o); if (r) for (const m of r) b.union(t.copy(o.geometry.boundingBox).applyMatrix4(m).applyMatrix4(M)); } else b.union(t.copy(o.geometry.boundingBox).applyMatrix4(M)); }
    p.bounds = b; if (!p.c) p.c = b.getCenter(new THREE.Vector3()); return p.c;
  }
  instRest(o) { for (const v of this.insts.values()) if (v.mesh === o) return v.rest; return null; }
  // glow on the selected part: twins drawn with a bright rim
  highlight(id) {
    if (this.hl === id) return; this.hl = id; for (const o of this.hlT || []) o.parent?.remove(o); this.hlT = []; const p = id && this.parts.get(id); if (!p) return; const m = this.hlM || (this.hlM = ghostMaterial(0xff8a3d, 1.5));
    for (const o of p.meshes) { if (!o.visible) continue; let t; if (o.isInstancedMesh) { t = new THREE.InstancedMesh(o.geometry, m, o.count); t.instanceMatrix = o.instanceMatrix; t.frustumCulled = false; } else t = new THREE.Mesh(o.geometry, m); t.renderOrder = 12; t.castShadow = false; o.parent.add(t); this.hlT.push(t); }
  }
  stats() { let t = 0, d = 0; for (const p of this.list) for (const m of p.meshes) { t += (m.geometry.index.count / 3) * (m.isInstancedMesh ? m.count : 1); d++; } return { tris: Math.round(t), draws: d, parts: this.list.length }; }
  dispose() { for (const g of this.geos) g.dispose(); for (const m of this.ghosts.values()) m.dispose(); for (const { mesh } of this.insts.values()) mesh.dispose(); }
}
