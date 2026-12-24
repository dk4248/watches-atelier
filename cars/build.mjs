// node cars/build.mjs <car>[.<section>] … [--fast]   → assets/cars/<car>.<section>.bin
// Sections: body, interior, engine, driveline, chassis. Without a section, builds all of the car's sections.
// Castings are meshed by helper processes in parallel and cached until a source file changes.
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url)), out = path.join(root, '../assets/cars'), self = fileURLToPath(import.meta.url);
fs.mkdirSync(out, { recursive: true });
const flags = process.argv.filter((a) => a.startsWith('--')), fast = flags.includes('--fast'); // --fast: no AO, for quick looks
const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));

async function one(id, name) {
  const { Scene } = await import('./lib/scene.mjs'), { packScene } = await import('./lib/pack.mjs'), car = (await import(`./${id}/index.mjs`)).default, s = car.sections.find((q) => q.name === name);
  if (!s) throw new Error(`no section ${id}.${name}`);
  const t0 = Date.now(), sc = new Scene(`${id}.${name}`); await s.build(sc);
  if (process.env.MESH_SHARD) process.exit(0);
  const gz = await packScene(sc, { ao: { ...(s.ao || {}), ...(fast ? { off: true, edge: 0 } : {}) } });
  fs.writeFileSync(path.join(out, `${id}.${name}.bin`), gz);
  console.log(`[cars] ${id}.${name} in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(0);
}
const files = (d) => fs.readdirSync(d).filter((f) => f.endsWith('.mjs') || f.endsWith('.js')).map((f) => path.join(d, f));
// never more than a few helpers at once, however many sections are asked for: each one needs a few hundred MB
const MAX = Math.max(1, Number(process.env.CAR_JOBS) || 3), queue = []; let busy = 0;
const slot = () => new Promise((ok) => { if (busy < MAX) { busy++; ok(); } else queue.push(ok); }), free = () => { const n = queue.shift(); if (n) n(); else busy--; };
const run = async (a, env) => { await slot(); try { return await spawned(a, env); } finally { free(); } };
const spawned = (a, env = {}) => new Promise((ok, bad) => { const c = spawn(process.execPath, [self, ...a, ...flags], { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...env } }); let log = ''; c.stdout.on('data', (d) => { log += d; }); c.stderr.on('data', (d) => { log += d; }); c.on('close', (code) => (code ? bad(new Error(log)) : ok(log))); });

async function section(id, name, workers) {
  const h = crypto.createHash('sha1'); for (const f of [...files(path.join(root, 'lib')), ...files(path.join(root, id)), path.join(root, '../src/garage/engine-math.js'), ...(id === 'rx7' ? [path.join(root, '../src/garage/rotary-math.js')] : [])].filter((f) => !f.endsWith('pack.mjs') && !f.endsWith('ao.mjs')).sort()) h.update(fs.readFileSync(f));
  const base = path.join(os.homedir(), '.cache/garage-work/mesh'), key = `${id}.${name}.`, dir = path.join(base, key + h.digest('hex').slice(0, 12));
  fs.mkdirSync(base, { recursive: true });
  if (!fs.existsSync(path.join(dir, 'done'))) {
    for (const d of fs.readdirSync(base)) if (d.startsWith(key)) fs.rmSync(path.join(base, d), { recursive: true });
    fs.mkdirSync(dir, { recursive: true });
    await Promise.all(Array.from({ length: workers }, (_, k) => run([`${id}.${name}`, '--one'], { MESH_DIR: dir, MESH_SHARD: `${k}/${workers}` })));
    fs.writeFileSync(path.join(dir, 'done'), '');
  }
  process.stdout.write(await run([`${id}.${name}`, '--one'], { MESH_DIR: dir }));
}

if (flags.includes('--one')) await one(...args[0].split('.'));
else {
  const jobs = [];
  for (const a of args.length ? args : ['lfa', 'dbs', 'r8', 'c4s', 'f1', 'rx7']) { const [id, only] = a.split('.'), car = (await import(`./${id}/index.mjs`)).default; for (const s of car.sections) if (!only || only === s.name) jobs.push([id, s.name, s.workers ?? 6]); }
  const res = await Promise.allSettled(jobs.map((j) => section(...j)));
  res.forEach((r, k) => { if (r.status === 'rejected') { console.error(`[cars] ${jobs[k][0]}.${jobs[k][1]} FAILED\n${r.reason.message}`); process.exitCode = 1; } });
}
