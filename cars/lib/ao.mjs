// Ambient occlusion baked per vertex with ray casting on worker threads.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';

const shared = (Src, arr) => { const b = new SharedArrayBuffer(arr.length * Src.BYTES_PER_ELEMENT); const o = new Src(b); o.set(arr); return o; };

if (!isMainThread && workerData?.job === 'ao') {
  const { pos, idx, roots, P, N, rays, dist, bias, sky } = workerData;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const bvh = MeshBVH.deserialize({ roots, index: idx }, geo, { setIndex: false });
  const ray = new THREE.Ray();
  // stratified cosine-weighted directions
  const S = Math.round(Math.sqrt(rays)), dirs = [];
  for (let a = 0; a < S; a++) for (let b = 0; b < S; b++) { const u = (a + 0.5) / S, v = (b + 0.5) / S, r = Math.sqrt(u), t = v * Math.PI * 2 + a * 0.7; dirs.push([r * Math.cos(t), r * Math.sin(t), Math.sqrt(Math.max(0, 1 - u))]); }
  parentPort.on('message', ({ s, e }) => {
    const out = new Uint8Array(e - s), bad = new Uint8Array(e - s);
    for (let v = s; v < e; v++) {
      const nx = N[v * 3], ny = N[v * 3 + 1], nz = N[v * 3 + 2];
      const sg = nz >= 0 ? 1 : -1, a = -1 / (sg + nz), b = nx * ny * a; // branchless ONB
      const tx = [1 + sg * nx * nx * a, sg * b, -sg * nx], ty = [b, sg + ny * ny * a, -ny];
      const rot = ((v * 0.61803398875) % 1) * Math.PI * 2, c = Math.cos(rot), q = Math.sin(rot);
      let occ = 0, tot = 0, back = 0;
      ray.origin.set(P[v * 3] + nx * bias, P[v * 3 + 1] + ny * bias, P[v * 3 + 2] + nz * bias);
      for (const d of dirs) {
        const x = d[0] * c - d[1] * q, y = d[0] * q + d[1] * c, z = d[2];
        const dx = tx[0] * x + ty[0] * y + nx * z, dy = tx[1] * x + ty[1] * y + ny * z, dz = tx[2] * x + ty[2] * y + nz * z;
        const w = 1 + sky * dz; // light comes mostly from above in a studio
        tot += w;
        ray.direction.set(dx, dy, dz);
        const h = bvh.raycastFirst(ray, THREE.DoubleSide, 0, dist);
        if (h) { const f = h.distance / dist; occ += w * (1 - f * f); const m = h.face.normal; if (m.x * dx + m.y * dy + m.z * dz > 0) back++; }
      }
      out[v - s] = Math.round(255 * Math.max(0, 1 - occ / tot));
      if (back > dirs.length * 0.3) bad[v - s] = 1; // the vertex sits inside another solid: its value means nothing
    }
    parentPort.postMessage({ s, out, bad }, [out.buffer, bad.buffer]);
  });
}

// occluders: list of Geo (vehicle frame); targets: list of { p, n } with matching world-space arrays.
// Returns one Uint8Array per target. rays per vertex, dist = reach in mm.
export async function bakeAO(occluders, targets, { rays = 100, dist = 400, bias = 0.4, sky = 0.35, threads = Math.max(2, os.cpus().length - 4) } = {}) {
  let np = 0, ni = 0;
  for (const g of occluders) { np += g.p.length; ni += g.i.length; }
  const pos = shared(Float32Array, { length: np }), idx = shared(Uint32Array, { length: ni });
  let a = 0, b = 0;
  for (const g of occluders) { pos.set(g.p, a); for (let k = 0; k < g.i.length; k++) idx[b + k] = g.i[k] + a / 3; a += g.p.length; b += g.i.length; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const bvh = new MeshBVH(geo, { useSharedArrayBuffer: true, maxLeafTris: 6 });
  const ser = MeshBVH.serialize(bvh, { cloneBuffers: false });
  let nv = 0; for (const t of targets) nv += t.p.length / 3;
  const P = shared(Float32Array, { length: nv * 3 }), N = shared(Float32Array, { length: nv * 3 });
  let o = 0; for (const t of targets) { P.set(t.p, o); N.set(t.n, o); o += t.p.length; }
  const res = new Uint8Array(nv), inv = new Uint8Array(nv), CH = 4000;
  let next = 0, done = 0;
  if (nv) await new Promise((ok, bad) => {
    const n = Math.min(threads, Math.ceil(nv / CH)), ws = [];
    for (let k = 0; k < n; k++) {
      const w = new Worker(new URL(import.meta.url), { workerData: { job: 'ao', pos, idx: ser.index, roots: ser.roots, P, N, rays, dist, bias, sky } });
      ws.push(w);
      const feed = () => { if (next < nv) { const s = next, e = Math.min(nv, s + CH); next = e; w.postMessage({ s, e }); } };
      w.on('message', ({ s, out, bad: b2 }) => { res.set(out, s); inv.set(b2, s); done += out.length; if (done >= nv) { ws.forEach((q) => q.terminate()); ok(); } else feed(); });
      w.on('error', bad);
      feed();
    }
  });
  const out = []; o = 0;
  for (const t of targets) { const n = t.p.length / 3, A = res.slice(o, o + n); if (t.i) fill(A, inv.subarray(o, o + n), t); out.push(A); o += n; }
  return out;
}

// Vertices buried in another part take the value of their visible neighbours, so no shadow bleeds out of the
// joint into a large triangle. Vertices split at hard edges are joined by position first.
function fill(A, bad, t) {
  const n = A.length; let m = 0; for (let k = 0; k < n; k++) m += bad[k]; if (!m || m === n) return;
  const key = new Map(), rep = new Int32Array(n); for (let v = 0; v < n; v++) { const k = `${Math.round(t.p[v * 3] * 50)},${Math.round(t.p[v * 3 + 1] * 50)},${Math.round(t.p[v * 3 + 2] * 50)}`; const r = key.get(k); if (r === undefined) { key.set(k, v); rep[v] = v; } else rep[v] = r; }
  let val = new Float32Array(n), ok = new Uint8Array(n); for (let v = 0; v < n; v++) if (!bad[v]) { val[v] = A[v]; ok[v] = 1; }
  for (let pass = 0; pass < 24; pass++) {
    const S = new Float32Array(n), C = new Uint16Array(n); let left = 0;
    const put = (a, b) => { if (ok[a] && !ok[b]) { const r = rep[b]; S[r] += val[a]; C[r]++; } };
    for (let k = 0; k < t.i.length; k += 3) { const a = t.i[k], b = t.i[k + 1], c = t.i[k + 2]; put(a, b); put(b, a); put(b, c); put(c, b); put(c, a); put(a, c); }
    let any = false; for (let v = 0; v < n; v++) if (!ok[v]) { const r = rep[v]; if (C[r]) { val[v] = S[r] / C[r]; ok[v] = 2; any = true; } else left++; }
    for (let v = 0; v < n; v++) if (ok[v] === 2) ok[v] = 1; if (!any || !left) break;
  }
  for (let v = 0; v < n; v++) if (bad[v] && ok[v]) A[v] = Math.round(val[v]);
}
