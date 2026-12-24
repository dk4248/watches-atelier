// What a car builder produces: parts (labelled, explodable), each holding meshes, moving nodes and
// instanced sets. Geometry is given in the vehicle frame unless it belongs to a node, whose own
// frame is the pivot the kinematics turn.
import { Geo, M4 } from './geo.mjs';

export class Part {
  constructor(scene, def) {
    this.scene = scene;
    this.def = { cat: 'misc', desc: '', facts: {}, explode: null, engExplode: null, anchor: null, priority: 2, xray: false, ...def };
    this.meshes = []; // { geo, mat, node, ao }
    this.nodes = [];
    this.insts = [];
  }
  // opts: node (name of a node of this part), ao: false to skip the bake, edge: max edge for the AO refine
  add(geo, mat, opts = {}) {
    if (Array.isArray(geo)) geo = Geo.merge(geo);
    if (!geo || !geo.i.length) return this;
    const raw = geo; // identity of a shared mesh
    if (!geo.n) geo = geo.shade(opts.crease ?? 32);
    this.meshes.push({ geo, mat, node: opts.node || null, ao: opts.ao ?? true, edge: opts.edge ?? null, uv: opts.uv || null, tag: opts.tag || null, share: opts.share ? (opts.share === true ? raw : opts.share) : null });
    return this;
  }
  // moving frame: `m` = rest matrix in the vehicle frame (or relative to `parent` node)
  node(name, m = M4.id(), parent = null) { this.nodes.push({ name, m: m.clone(), parent }); return this; }
  // instanced set: `mats` rest matrices; the runtime may rewrite them every frame by name
  inst(name, geo, mat, mats, opts = {}) {
    if (!geo.n) geo = geo.shade(opts.crease ?? 32);
    this.insts.push({ name, geo, mat, mats, ao: opts.ao ?? true, node: opts.node || null, dynamic: opts.dynamic ?? true });
    return this;
  }
}

export class Scene {
  constructor(id) { this.id = id; this.parts = []; this.byId = new Map(); this.extra = {}; }
  part(id, def = {}) {
    if (this.byId.has(id)) return this.byId.get(id);
    const p = new Part(this, { id, ...def });
    this.parts.push(p); this.byId.set(id, p);
    return p;
  }
}
