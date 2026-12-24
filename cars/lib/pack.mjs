// Scene → compact binary (gzip of a JSON header plus delta-coded, byte-split vertex streams).
// The matching decoder is src/garage/pack.js. Positions are quantised to 16 bits per mesh.
import zlib from 'node:zlib';
import * as THREE from 'three';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { Geo, M4 } from './geo.mjs';
import { bakeAO } from './ao.mjs';

await MeshoptEncoder.ready;
await MeshoptSimplifier.ready;

// The AO bake needs a dense mesh; afterwards vertices that carry no information go again. Normals and AO
// count as attributes, so shading detail survives. err in mm.
// `gloss` is how much a normal error costs: 1/gloss radians count as much as `err` mm.
function thin(geo, ao, err, gloss = 40, shade = 16) {
  if (!ao || geo.nt < 60) return { geo, ao };
  const n = geo.nv, A = new Float32Array(n * 4); for (let v = 0; v < n; v++) { A[v * 4] = geo.n[v * 3]; A[v * 4 + 1] = geo.n[v * 3 + 1]; A[v * 4 + 2] = geo.n[v * 3 + 2]; A[v * 4 + 3] = ao[v] / 255; }
  const pos = Float32Array.from(geo.p), b = geo.bbox(), ext = Math.max(...b.size, 1e-3), W = err / ext; // attribute weights in the same unit as the position error
  const [out] = MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(geo.i), pos, 3, A, 4, [W * gloss, W * gloss, W * gloss, W * shade], null, 0, W, []);
  if (!out.length) return { geo, ao };
  const map = new Int32Array(n).fill(-1), P = [], N = [], Q = [], I = new Uint32Array(out.length); let c = 0;
  for (let k = 0; k < out.length; k++) { const v = out[k]; if (map[v] < 0) { map[v] = c++; P.push(geo.p[v * 3], geo.p[v * 3 + 1], geo.p[v * 3 + 2]); N.push(geo.n[v * 3], geo.n[v * 3 + 1], geo.n[v * 3 + 2]); Q.push(ao[v]); } I[k] = map[v]; }
  return { geo: new Geo(Float64Array.from(P), I, Float32Array.from(N)), ao: Uint8Array.from(Q) };
}

const zz = (v) => (v << 1) ^ (v >> 31);

function reorder(g, ao, uv) {
  const idx = Uint32Array.from(g.i);
  const [remap, unique] = MeshoptEncoder.reorderMesh(idx, true, true);
  const n = g.nv, p = new Float32Array(unique * 3), nr = new Float32Array(unique * 3), a = ao ? new Uint8Array(unique) : null, u = uv ? new Float32Array(unique * 2) : null;
  for (let v = 0; v < n; v++) {
    const m = remap[v]; if (m === 0xffffffff || m >= unique) continue;
    for (let c = 0; c < 3; c++) { p[m * 3 + c] = g.p[v * 3 + c]; nr[m * 3 + c] = g.n[v * 3 + c]; }
    if (a) a[m] = ao[v];
    if (u) { u[m * 2] = uv[v * 2]; u[m * 2 + 1] = uv[v * 2 + 1]; }
  }
  return { idx, p, n: nr, ao: a, uv: u, nv: unique };
}

// oct-encoded normal, two signed 16-bit values rounded to `m` steps (mirror-gloss paint needs the finest)
function octStep(x, y, z, m) {
  const s = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; let u = x / s, v = y / s;
  if (z < 0) { const a = (1 - Math.abs(v)) * (u >= 0 ? 1 : -1), b = (1 - Math.abs(u)) * (v >= 0 ? 1 : -1); u = a; v = b; }
  return [Math.round(u * m), Math.round(v * m)];
}

const GLOSS = /paint|satinSilver|satinTitan|chrome|polish|wheel|rim|steel|mirror|gloss|glass|machined|alu|piano|lens/;

export async function packScene(scene, { ao = {}, log = console.log } = {}) {
  const geos = [], geoIndex = new Map(), chunks = [];
  const jobs = []; // AO jobs
  const parts = scene.parts.map((part) => {
    const nodeM = new Map();
    for (const nd of part.nodes) nodeM.set(nd.name, nd.parent ? M4.mul(nodeM.get(nd.parent), nd.m) : nd.m);
    // merge static meshes that share (node, material, uv-ness)
    const groups = new Map();
    for (const m of part.meshes) {
      const key = `${m.node || ''}|${m.mat}|${m.uv || m.share ? geos.length + Math.random() : ''}|${m.ao}|${m.tag || ''}`;
      if (!groups.has(key)) groups.set(key, { node: m.node, mat: m.mat, ao: m.ao, uv: m.uv, tag: m.tag, share: m.share, list: [] });
      let g = m.geo; const edge = m.edge ?? ao.edge ?? 0;
      if (edge && m.ao && !m.uv && !(m.share && geoIndex.has(m.share))) g = g.refine(edge);
      groups.get(key).list.push(g);
    }
    const meshes = [];
    for (const g of groups.values()) {
      if (g.share && geoIndex.has(g.share)) { meshes.push({ g: geoIndex.get(g.share), m: g.mat, n: g.node || undefined, t: g.tag || undefined }); const gg = geos[geoIndex.get(g.share)].geo, wm2 = g.node ? nodeM.get(g.node) : null; jobs.push({ id: -1, geo: wm2 ? gg.apply(wm2) : gg, bake: false, group: part.def.aoGroup || 'default' }); continue; }
      const geo = g.list.length > 1 ? Geo.merge(g.list) : g.list[0], id = geos.length; if (g.share) geoIndex.set(g.share, id);
      geos.push({ geo, uv: g.uv, ao: null, mat: g.mat });
      const wm = g.node ? nodeM.get(g.node) : null;
      jobs.push({ id, geo: wm ? geo.apply(wm) : geo, bake: g.ao, group: part.def.aoGroup || 'default' });
      meshes.push({ g: id, m: g.mat, n: g.node || undefined, t: g.tag || undefined });
    }
    const insts = part.insts.map((s) => {
      let id = geoIndex.get(s.geo);
      if (id === undefined) {
        id = geos.length; geoIndex.set(s.geo, id); geos.push({ geo: s.geo, uv: null, ao: null, mat: s.mat });
        const wm = s.node ? M4.mul(nodeM.get(s.node), s.mats[0]) : s.mats[0];
        jobs.push({ id, geo: s.geo.apply(wm), bake: s.ao, group: part.def.aoGroup || 'default', extra: s.mats.slice(1).map((m) => s.geo.apply(s.node ? M4.mul(nodeM.get(s.node), m) : m)) });
      }
      return { name: s.name, g: id, m: s.mat, n: s.node || undefined, dyn: s.dynamic || undefined, mats: s.mats.map((m) => m.elements.map((v) => +v.toFixed(5))) };
    });
    return { ...part.def, nodes: part.nodes.map((nd) => ({ name: nd.name, parent: nd.parent || undefined, m: nd.m.elements.map((v) => +v.toFixed(6)) })), meshes, insts };
  });

  // AO per group: a group is occluded by itself plus the groups listed for it
  const see = ao.see || {}, names = [...new Set(jobs.map((j) => j.group))];
  const t0 = Date.now();
  for (const g of names) {
    const tg = jobs.filter((j) => j.group === g && j.bake);
    if (!tg.length || ao.off) { for (const j of tg) geos[j.id].ao = new Uint8Array(j.geo.nv).fill(255); continue; }
    const occ = jobs.filter((j) => j.group === g || (see[g] || []).includes(j.group)).flatMap((j) => [j.geo, ...(j.extra || [])]);
    const out = await bakeAO(occ, tg.map((j) => ({ p: j.geo.p, n: j.geo.n, i: j.geo.i })), { ...ao, ...(ao.groups?.[g] || {}) });
    tg.forEach((j, k) => { geos[j.id].ao = out[k]; });
  }
  for (const q of geos) if (q.geo.presetAO) q.ao = q.geo.presetAO; // light versions bring the full model's bake along
  log(`[pack] AO ${((Date.now() - t0) / 1000).toFixed(1)} s`);

  // thin out what the bake no longer needs
  const err = ao.thin ?? 0.05; let before = 0, after = 0;
  if (!ao.off && err) for (const q of geos) { if (q.uv || !q.ao || /^paint|^glass/.test(q.mat || '')) continue; before += q.geo.nt; const t = thin(q.geo, q.ao, err, GLOSS.test(q.mat || '') ? 90 : 34, GLOSS.test(q.mat || '') ? 40 : 16); q.geo = t.geo; q.ao = t.ao; after += q.geo.nt; }
  if (before) log(`[pack] thinned ${(before / 1000).toFixed(0)}k → ${(after / 1000).toFixed(0)}k tris`);
  const nm = ao.fineNormals ? 8191 : 511, minStep = ao.step ?? 0.02;
  let off = 0, tris = 0, verts = 0;
  const push = (arr) => { const b = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength); chunks.push(b); const o = off; off += b.length; return o; };
  const table = geos.map(({ geo, uv, ao: aoV }) => {
    const r = reorder(geo, aoV, uv), nv = r.nv, bb = { min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] };
    for (let v = 0; v < nv; v++) for (let c = 0; c < 3; c++) { const x = r.p[v * 3 + c]; if (x < bb.min[c]) bb.min[c] = x; if (x > bb.max[c]) bb.max[c] = x; }
    const ext0 = Math.max(bb.max[0] - bb.min[0], bb.max[1] - bb.min[1], bb.max[2] - bb.min[2], 1e-6), ext = Math.max(ext0, minStep * 65535), q = 65535 / ext;
    const lo = new Uint8Array(nv * 3), hi = new Uint8Array(nv * 3), pr = [0, 0, 0];
    for (let c = 0; c < 3; c++) { pr[c] = 0; for (let v = 0; v < nv; v++) { const x = Math.round((r.p[v * 3 + c] - bb.min[c]) * q), d = zz(((x - pr[c]) << 16) >> 16) & 0xffff; pr[c] = x; lo[c * nv + v] = d & 255; hi[c * nv + v] = d >> 8; } }
    const nb = new Uint8Array(nv * 4); let pu = 0, pv = 0;
    for (let v = 0; v < nv; v++) { const [a, b] = octStep(r.n[v * 3], r.n[v * 3 + 1], r.n[v * 3 + 2], nm), d = zz(a - pu) & 0xffff, e = zz(b - pv) & 0xffff; nb[v] = d & 255; nb[nv + v] = d >> 8; nb[2 * nv + v] = e & 255; nb[3 * nv + v] = e >> 8; pu = a; pv = b; }
    const ab = r.ao ? new Uint8Array(nv) : null; if (ab) { let p = 0; for (let v = 0; v < nv; v++) { ab[v] = (r.ao[v] - p) & 255; p = r.ao[v]; } }
    const ni = r.idx.length, wide = nv > 65535, planes = wide ? 3 : 2, ib = new Uint8Array(ni * planes); let hw = 0;
    for (let k = 0; k < ni; k++) { const code = hw - r.idx[k]; if (code === 0) hw++; ib[k] = code & 255; ib[ni + k] = (code >> 8) & 255; if (wide) ib[2 * ni + k] = (code >> 16) & 255; }
    tris += ni / 3; verts += nv;
    const e = { nv, ni, nm, min: bb.min.map((v) => +v.toFixed(4)), s: ext, w: wide ? 1 : undefined, o: [push(lo), push(hi), push(nb), ab ? push(ab) : -1, push(ib)] };
    if (r.uv) { while (off % 4) { chunks.push(Buffer.alloc(1)); off++; } e.uv = push(r.uv); }
    return e;
  });
  const head = Buffer.from(JSON.stringify({ v: 1, id: scene.id, parts, geos: table, extra: scene.extra }));
  const len = Buffer.alloc(8); len.write('CARP', 0); len.writeUInt32LE(head.length, 4);
  const pad = Buffer.alloc((4 - ((8 + head.length) % 4)) % 4, 32); // keep the data block 4-aligned
  len.writeUInt32LE(head.length + pad.length, 4);
  const raw = Buffer.concat([len, head, pad, ...chunks]);
  const gz = zlib.gzipSync(raw, { level: 9 });
  if (process.argv.includes('--stats')) { const L = parts.map((p) => [p.id, p.meshes.reduce((a, m) => a + geos[m.g].geo.nt, 0) + p.insts.reduce((a, m) => a + geos[m.g].geo.nt, 0)]).sort((a, b) => b[1] - a[1]); log(L.slice(0, 14).map(([a, b]) => `${a} ${(b / 1000).toFixed(0)}k`).join(', ')); }
  log(`[pack] ${scene.id}: ${parts.length} parts, ${(tris / 1000).toFixed(0)}k tris, ${(verts / 1000).toFixed(0)}k verts, raw ${(raw.length / 1e6).toFixed(2)} MB → ${(gz.length / 1e6).toFixed(2)} MB`);
  return gz;
}
void THREE;
