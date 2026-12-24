import { h, setText } from './util.js';

// The story strip: a machine explained in five steps, with everything else out of the way. One strip serves
// cars and watches. "All controls" brings the full bar back; the choice is remembered.
const KEY = 'atelier.controls';
const CSS = `
html.story-on .ui .bar, html.story-on .ui .zoom { display: none !important; }
html.story-on .g-fire, html.story-on .g-slow { display: none; }
.story { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2; display: flex; flex-direction: column; align-items: center; pointer-events: none; padding: 120px 24px calc(18px + var(--pad-b)); color: var(--ink); background: linear-gradient(to top, var(--bg-bottom) 0%, color-mix(in srgb, var(--bg-bottom) 94%, transparent) 52%, transparent 100%); transition: opacity .6s; }
.story[hidden] { display: none; } .story.rest .s-row { opacity: 0; } .story.done .s-text { opacity: 0; } .story.done.rest { background: none; }
.s-text { max-width: 660px; text-align: center; transition: opacity .7s; } .s-text h2 { margin: 0; font-weight: 300; font-size: 32px; line-height: 1.15; } .s-text p { margin: 9px 0 0; font-size: 16px; line-height: 1.5; color: var(--ink-2); text-wrap: balance; }
.s-row { display: flex; align-items: center; gap: 26px; margin-top: 20px; transition: opacity .6s; pointer-events: auto; }
.s-row button { appearance: none; border: 0; background: none; color: var(--ink-2); font-size: 14px; padding: 8px 4px; cursor: pointer; transition: color .2s; } .s-row button:hover, .s-row button:focus-visible { color: var(--ink); } .s-row button[aria-pressed="true"] { color: var(--accent); }
.s-steps { display: flex; gap: 4px; } .s-steps button { width: 104px; border-top: 2px solid var(--rule-2); padding: 9px 4px 6px; text-align: center; transition: border-color .4s, color .2s; } .s-steps button.past { border-top-color: var(--ink-3); } .s-steps button[aria-current="step"] { border-top-color: var(--accent); color: var(--ink); }
.s-back { position: fixed; right: max(16px, var(--side-r)); bottom: calc(18px + var(--pad-b)); z-index: 3; }
@media (max-width: 860px) { .s-row { flex-wrap: wrap; justify-content: center; gap: 4px 18px; } .s-steps button { width: 62px; font-size: 12.5px; } .s-text h2 { font-size: 24px; } }`;

export function createStory() {
  const docEl = document.documentElement; if (!document.getElementById('story-css')) { const s = document.createElement('style'); s.id = 'story-css'; s.textContent = CSS; document.head.append(s); }
  let deck = null, at = 0, full = false, moved = performance.now(), told = 0, awake = false; try { full = localStorage.getItem(KEY) === 'all'; } catch { /* ignore */ }
  const E = { h: h('h2'), p: h('p'), steps: h('div', { class: 's-steps', role: 'group', 'aria-label': 'Story' }), tools: h('span', { style: 'display:contents' }) }; E.text = h('div', { class: 's-text', 'aria-live': 'polite' }, E.h, E.p);
  const all = h('button', { type: 'button', title: 'Show every control', onclick: () => setFull(true) }, 'All controls'), leave = h('button', { type: 'button', title: 'Back to the garage (G)', onclick: () => deck?.leave() }, 'Garage');
  E.row = h('div', { class: 's-row' }, leave, E.steps, E.tools, all); E.root = h('section', { class: 'story', hidden: true }, E.text, E.row); E.back = h('button', { type: 'button', class: 'btn s-back', hidden: true, title: 'Hide the controls and follow the story', onclick: () => { setFull(false); go(at); } }, 'Story'); document.body.append(E.root, E.back);
  function show() { const on = !!deck && awake && !full; E.root.hidden = !on; E.back.hidden = !(deck && awake && full); docEl.classList.toggle('story-on', on); }
  function setFull(v) { full = v; try { localStorage.setItem(KEY, v ? 'all' : 'story'); } catch { /* ignore */ } show(); window.dispatchEvent(new Event('resize')); }
  function mark() { [...E.steps.children].forEach((b, k) => { b.classList.toggle('past', k < at); if (k === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
  function go(k, { quiet = false } = {}) { if (!deck) return; at = Math.max(0, Math.min(deck.steps.length - 1, k)); const s = deck.steps[at]; setText(E.h, s.title); setText(E.p, s.text); told = performance.now(); E.root.classList.remove('done'); mark(); if (!quiet) s.go?.(); }
  window.addEventListener('pointermove', () => { moved = performance.now(); E.root.classList.remove('rest'); }, { passive: true }); window.addEventListener('keydown', () => { moved = performance.now(); E.root.classList.remove('rest'); });
  setInterval(() => { if (E.root.hidden) return; const t = performance.now(), over = E.root.matches(':hover') || E.root.contains(document.activeElement) && document.activeElement !== document.body; E.root.classList.toggle('rest', t - moved > 5000 && !over); E.root.classList.toggle('done', t - told > 16000 && t - moved > 5000); }, 400);
  return {
    get on() { return !E.root.hidden; }, get step() { return at; }, get deck() { return deck; }, go, next: (d = 1) => { if (!E.root.hidden) go(at + d); },
    // deck = { steps: [{ label, title, text, go }], tools: [element], leave }
    set(d, start = 0) { deck = d; E.steps.textContent = ''; E.tools.textContent = ''; if (d) { d.steps.forEach((s, k) => E.steps.append(h('button', { type: 'button', onclick: () => go(k) }, s.label))); for (const t of d.tools || []) E.tools.append(t); go(start, { quiet: true }); } show(); },
    // the strip belongs to the hands-on mode only
    awake(v) { if (awake !== v) { awake = v; show(); } },
  };
}
