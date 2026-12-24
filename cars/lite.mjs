// node cars/lite.mjs <car> …   → assets/cars/<car>.lite.bin
// The parked version of a car for the garage room: the finished body, wheels and cabin of the full packs,
// frozen, merged by material and thinned to a fraction of the triangles, keeping the baked shading.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { MeshoptSimplifier } from 'meshoptimizer';
import { decodePack } from '../src/garage/pack.js';
import { Geo } from './lib/geo.mjs';
import { Scene } from './lib/scene.mjs';
import { packScene } from './lib/pack.mjs';

await MeshoptSimplifier.ready;
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../assets/cars');
const V = new THREE.Vector3();

export async function lite(id) {
  const by = new Map(); let before = 0;
  for (const section of ['body', 'chassis', 'interior']) {
    const pack = await decodePack(new Uint8Array(fs.readFileSync(path.join(dir, `${id}.${section}.bin`)))), off = new THREE.Matrix4().makeTranslation(...(pack.extra?.offset || [0, 0, 0]));
    for (const p of pack.parts) {
      const node = new Map(); for (const n of p.nodes) { const m = new THREE.Matrix4().fromArray(n.m); node.set(n.name, n.parent ? node.get(n.parent).clone().multiply(m) : m); }
      const add = (g, mat, n, inst) => {
        const geo = pack.geos[g]; if (geo.attributes.uv) return; // painted dials and badges are too small to read from here
        const M = off.clone(); if (n) M.multiply(node.get(n)); if (inst) M.multiply(inst); const N3 = new THREE.Matrix3().getNormalMatrix(M), flip = M.determinant() < 0;
        const A = geo.attributes, nv = A.position.count, key = `${section === 'interior' ? 'in' : 'out'}|${mat}`; let b = by.get(key); if (!b) by.set(key, b = { mat, section, P: [], N: [], A: [], I: [], n: 0 });
        for (let v = 0; v < nv; v++) { V.fromBufferAttribute(A.position, v).applyMatrix4(M); b.P.push(V.x, V.y, V.z); V.fromBufferAttribute(A.normal, v).applyMatrix3(N3).normalize(); b.N.push(V.x, V.y, V.z); b.A.push(A.ao.getX(v) * 255); }
        const I = geo.index; for (let k = 0; k < I.count; k += 3) b.I.push(b.n + I.getX(k), b.n + I.getX(k + (flip ? 2 : 1)), b.n + I.getX(k + (flip ? 1 : 2))); b.n += nv; before += I.count / 3;
      };
      for (const m of p.meshes) if (m.t !== 'cut') add(m.g, m.m, m.n);
      for (const s of p.insts) for (const e of s.mats) add(s.g, s.m, s.n, new THREE.Matrix4().fromArray(e));
    }
  }
  const sc = new Scene(`${id}.lite`), part = sc.part('car', { name: 'car', cat: 'body' }); let after = 0;
  for (const b of by.values()) {
    const nt = b.I.length / 3, skin = /^paint|^glass/.test(b.mat), inside = b.section === 'interior', want = skin ? Math.min(nt, Math.max(9000, nt * 0.3)) : Math.min(nt, Math.max(300, nt * (inside ? 0.06 : 0.1)));
    const pos = Float32Array.from(b.P), attr = new Float32Array(b.n * 4); for (let v = 0; v < b.n; v++) { attr[v * 4] = b.N[v * 3]; attr[v * 4 + 1] = b.N[v * 3 + 1]; attr[v * 4 + 2] = b.N[v * 3 + 2]; attr[v * 4 + 3] = b.A[v] / 255; }
    const w = skin ? 0.6 : 0.12, err = skin ? 0.0006 : inside ? 0.006 : 0.004; let [ix] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(b.I), pos, 3, attr, 4, [w, w, w, w * 0.5], null, Math.floor(want) * 3, err, []);
    if (!ix.length) continue; const map = new Int32Array(b.n).fill(-1), P = [], N = [], A = [], I = new Uint32Array(ix.length); let c = 0; ix.forEach((v, k) => { if (map[v] < 0) { map[v] = c++; P.push(b.P[v * 3], b.P[v * 3 + 1], b.P[v * 3 + 2]); N.push(b.N[v * 3], b.N[v * 3 + 1], b.N[v * 3 + 2]); A.push(b.A[v]); } I[k] = map[v]; });
    const g = new Geo(Float64Array.from(P), I, Float32Array.from(N)); g.presetAO = Uint8Array.from(A, Math.round); after += ix.length / 3; part.mesh ? part.mesh(g, b.mat, { ao: false }) : part.add(g, b.mat, { ao: false });
  }
  const gz = await packScene(sc, { ao: { off: true, edge: 0, fineNormals: true, step: 0.05 } }); fs.writeFileSync(path.join(dir, `${id}.lite.bin`), gz);
  console.log(`[lite] ${id}: ${(before / 1e3).toFixed(0)}k → ${(after / 1e3).toFixed(0)}k tris, ${by.size} materials, ${(gz.length / 1e6).toFixed(2)} MB`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const id of process.argv.slice(2)) await lite(id);
