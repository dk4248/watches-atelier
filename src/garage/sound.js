import { createVoice } from './engine-voice.js';

// Web Audio host for the engine voice. Off until someone asks for it: a wallpaper must not make noise by itself.
// voice settings per car: pipe lengths in m, resonances in Hz.
export const VOICES = {
  lfa: { evo: 137, header: 0.72, pipe: 1.35, edge: 3.2, blow: 17, reflect: 0.46, cross: 0.55, tail: [205, 520], tailGain: 0.85, bright: 0.95, intake: [[290, 2.4, 0.9], [600, 3.4, 1.2], [1180, 3, 0.7]], intakeGain: 1.05, crackle: 0.25, mech: 26, gain: 1.7, lift: 1 },
  r8: { evo: 144, header: 0.6, pipe: 1.0, edge: 2.4, blow: 20, reflect: 0.58, cross: 0.28, tail: [128, 335], tailGain: 1.15, bright: 0.86, intake: [[180, 2, 0.9], [420, 2.6, 0.7], [860, 2.4, 0.4]], intakeGain: 0.6, crackle: 0.9, mech: 25, gain: 1.35 },
  dbs: { evo: 135, header: 0.4, pipe: 1.9, edge: 4.5, blow: 25, reflect: 0.5, cross: 0.7, tail: [92, 240], tailGain: 1.35, bright: 0.55, intake: [[150, 2, 0.6], [330, 2.4, 0.4]], intakeGain: 0.35, crackle: 1, mech: 22, turbo: true, gain: 1.4 },
  c4s: { evo: 138, header: 0.32, pipe: 1.15, edge: 3.4, blow: 23, reflect: 0.52, cross: 0.4, tail: [118, 300], tailGain: 1.25, bright: 0.66, intake: [[170, 2, 0.7], [380, 2.4, 0.5]], intakeGain: 0.45, crackle: 0.8, mech: 24, turbo: true, gain: 1.4 },
  f1: { evo: 142, header: 0.62, pipe: 1.15, edge: 2.8, blow: 19, reflect: 0.5, cross: 0.4, tail: [150, 390], tailGain: 1, bright: 0.82, intake: [[210, 2.6, 1.25], [430, 3.2, 1.3], [880, 3, 0.8]], intakeGain: 1.25, crackle: 0.5, mech: 24, gain: 1.45 },
  // the exhaust port is simply uncovered: a hard, fast pulse twice per turn (evo counts from combustion top centre)
  rx7: { evo: 195, header: 0.5, pipe: 2.1, edge: 2.2, blow: 21, reflect: 0.62, cross: 0, tail: [118, 310], tailGain: 1.25, bright: 0.78, intake: [[165, 2, 0.6], [390, 2.6, 0.5]], intakeGain: 0.4, crackle: 1.35, mech: 17, turbo: true, gain: 1.5 },
};
// a rotor fires at every turn of the shaft, so it sounds twice in the voice's 720-degree loop
export const voiceSpec = (engine) => engine.rotary ? ({ ...VOICES[engine.id], idle: engine.idle, redline: engine.redline, cyl: [0, 360].flatMap((o) => engine.order.map((id) => ({ fire: engine.fire[id] + o, bank: 0 }))) }) : ({ ...VOICES[engine.id], idle: engine.idle, redline: engine.redline, cyl: engine.order.map((id) => ({ fire: engine.fire[id], bank: engine.banks.findIndex((b) => b.cyl.includes(id)) })) });

// One audio node for the life of the page. Taking a node out of a running graph, or adding the module again, can lock
// WebKit's page thread and its audio threads against each other for good (the whole wallpaper froze while a car loaded),
// so changing cars only posts the new engine to the node that is already there.
export function createSound() {
  let ctx = null, node = null, on = false, spec = null, level = 0.7, mode = '', building = null; const last = { rpm: 0, load: 0, boost: 0, cut: 0 };
  const send = (o) => { if (!node) return; if (node.port) node.port.postMessage(o); else { if ('spec' in o) node.voice = o.spec && createVoice(o.spec, ctx.sampleRate); if (o.p) node.voice?.set(o.p); } };
  const context = () => { const AC = window.AudioContext || window.webkitAudioContext; if (!ctx && AC) ctx = new AC({ latencyHint: 'interactive' }); return ctx; };
  async function build() {
    if (!context()) throw new Error('no audio');
    const src = `const createVoice = ${createVoice.toString()};\nregisterProcessor('engine-voice', class extends AudioWorkletProcessor { constructor() { super(); this.v = null; this.port.onmessage = (e) => { const d = e.data; if ('spec' in d) this.v = d.spec && createVoice(d.spec, sampleRate); if (d.p && this.v) this.v.set(d.p); }; } process(i, o) { const c = o[0]; if (this.v) this.v.render(c[0], c[1] || c[0]); return true; } });`;
    try {
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); try { await ctx.audioWorklet.addModule(url); } catch { await ctx.audioWorklet.addModule(`data:text/javascript;base64,${btoa(src)}`); } finally { URL.revokeObjectURL(url); }
      node = new AudioWorkletNode(ctx, 'engine-voice', { numberOfInputs: 0, outputChannelCount: [2] }); mode = 'worklet';
    } catch { mode = 'script'; node = ctx.createScriptProcessor(1024, 0, 2); node.onaudioprocess = (e) => { const b = e.outputBuffer, l = b.getChannelData(0), r = b.getChannelData(1); if (node.voice) node.voice.render(l, r); else { l.fill(0); r.fill(0); } }; }
    send({ spec }); node.connect(ctx.destination);
  }
  const ready = () => building || (building = build().catch((e) => { building = null; throw e; }));
  const kick = () => { if (on && ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); }; for (const n of ['pointerdown', 'keydown']) window.addEventListener(n, kick, { capture: true, passive: true });
  return {
    get on() { return on; }, get mode() { return mode; }, get context() { return ctx; },
    // each car has its own firing order and pipes
    setCar(engine) { spec = VOICES[engine.id] ? voiceSpec(engine) : null; if (node) send({ spec }); else if (on && spec) ready().catch((e) => console.warn('[sound]', e.message)); },
    async toggle(v = !on) { on = v; if (!on) { send({ p: { vol: 0 } }); setTimeout(() => { if (!on) ctx?.suspend().catch(() => {}); }, 350); return; } if (!spec) return; context()?.resume().catch(() => {}); /* inside the click: browsers insist */ await ready(); if (on) ctx.resume().catch(() => {}); },
    // inside a click: gets the sound ready for a car that is still loading
    prime() { on = true; context()?.resume().catch(() => {}); },
    setLevel(v) { level = v; },
    // s = simulation state; quiet = nobody is at the controls
    update(s, quiet) { if (!node || !ctx || ctx.state !== 'running') return; last.rpm = s.rpm; last.load = s.throttle; last.boost = s.boost || 0; last.cut = s.limiter ? 1 : 0; send({ p: { ...last, vol: on && !quiet ? level : 0 } }); },
    pause() { ctx?.suspend(); }, resume() { if (on) ctx?.resume(); },
  };
}
