// node cars/check.mjs <car>   Finds hidden parts that poke out through the closed bodywork.
// A point inside the car sees bodywork straight above it and straight out to its side.
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { decodePack } from '../src/garage/pack.js';

const id = process.argv[2] || 'lfa', root = path.dirname(new URL(import.meta.url).pathname), dir = path.join(root, '../assets/cars'), load = async (s) => { const f = path.join(dir, `${id}.${s}.bin`); return fs.existsSync(f) ? decodePack(new Uint8Array(fs.readFileSync(f))) : null; };
const SKIP = /^(wheel|tyre|disc|caliper|parking|knuckle|mirror|exhaust-tips|underbody|splitter|hub|drive-?shaft|axle|front-shaft|suspension|brake)/;
function* meshes(pack) { // world-space triangles of every mesh and instance (rest pose)
  for (const p of pack.parts) {
    const N = new Map(), M = (n) => { if (!n) return new THREE.Matrix4(); if (N.has(n)) return N.get(n); const d = p.nodes.find((q) => q.name === n), m = new THREE.Matrix4().fromArray(d.m); if (d.parent) m.premultiply(M(d.parent)); N.set(n, m); return m; };
    for (const m of p.meshes) yield { p, m, g: pack.geos[m.g], M: M(m.n) }; for (const s of p.insts) for (const e of s.mats) yield { p, m: s, g: pack.geos[s.g], M: M(s.n).clone().multiply(new THREE.Matrix4().fromArray(e)) };
  }
}
const pos = (g) => g.attributes.position.array, idx = (g) => g.index.array, body = await load('body'); if (!body) throw new Error(`no body pack for ${id}`);
const P = [], I = [], v = new THREE.Vector3(); for (const { g, M, m } of meshes(body)) { const a = pos(g), st = g.stride || 3, o = P.length / 3; for (let k = 0; k < a.length; k += st) { v.set(a[k], a[k + 1], a[k + 2]); v.applyMatrix4(M); P.push(v.x, v.y, v.z); } for (const q of idx(g)) I.push(q + o); }
const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(P), 3)); geo.setIndex(new THREE.BufferAttribute(Uint32Array.from(I), 1)); const bvh = new MeshBVH(geo), ray = new THREE.Ray(), up = new THREE.Vector3(0, 0, 1), ex = new THREE.Vector3(1, 0, 0), ey = new THREE.Vector3(0, 1, 0), out = new THREE.Vector3(), spec = await import(`./${id}/spec.mjs`), wheels = [0, spec.chassis.wheelbase]; let bad = 0;
for (const s of ['interior', 'engine', 'driveline', 'chassis']) {
  const pk = await load(s); if (!pk) continue; const R = new Map();
  for (const { p, g, M, m } of meshes(pk)) { if (SKIP.test(p.id)) continue; const a = pos(g), st = g.stride || 3, n = a.length / st, step = Math.max(1, Math.floor(n / 1500)); for (let k = 0; k < n; k += step) { const o = k * st; v.set(a[o], a[o + 1], a[o + 2]); v.applyMatrix4(M); if (v.z < 330) continue; // a gap between two panels must not count as an opening: the whole bundle has to escape
      const free = (d, u, w) => { for (const [i, j] of [[0, 0], [14, 9], [-13, 11], [10, -14], [-11, -12], [24, 2], [-24, -3], [3, 25], [-2, -25]]) { ray.origin.copy(v).addScaledVector(u, i).addScaledVector(w, j); ray.direction.copy(d); if (bvh.raycastFirst(ray, THREE.DoubleSide)) return false; } return true; };
      const arch = Object.values(wheels).some((x) => Math.abs(v.x - x) < 420); if (!free(up, ex, ey) && (arch || v.z > 700 || !free(out.set(0, Math.sign(v.y) || 1, 0), ex, up))) continue; const c = bvh.closestPointToPoint(v, {}); const r = R.get(p.id) || { n: 0, d: 0, at: null, m: m.m }; r.n++; if (c.distance > r.d) { r.d = c.distance; r.at = v.toArray().map(Math.round); } R.set(p.id, r); } }
  for (const [n, r] of [...R].sort((a, b) => b[1].d - a[1].d)) if (r.d > 1.5) { bad++; console.log(`${s}/${n}: ${r.n} points outside, worst ${r.d.toFixed(0)} mm at [${r.at}] (${r.m})`); }
}
console.log(bad ? `${bad} part(s) to look at` : 'nothing pokes through the body');
