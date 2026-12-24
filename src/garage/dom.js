// Markup and styles of the garage interface. It shares the page's design tokens and classes (.btn, .seg,
// .tgl, .panel, .caption …) with the watch side, so both look like one application.
import { h } from '../ui/util.js';

const CSS = `
html.garage-on #ui { display: none !important; }
.gar[hidden] { display: none !important; }
.gar .title { font-size: 40px; }
.g-hud { gap: 4px; min-width: 250px; }
.g-line { display: flex; align-items: baseline; gap: 8px; justify-content: flex-end; }
.g-rpm { font-size: 34px; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; font-family: var(--font-mono); }
.g-unit { color: var(--ink-2); }
.g-bar { position: relative; width: 250px; height: 5px; background: var(--rule); overflow: hidden; margin: 4px 0 6px; }
.g-bar i { position: absolute; inset: 0; background: var(--ink); transform-origin: 0 50%; transform: scaleX(0); }
.g-bar b { position: absolute; top: 0; bottom: 0; right: 0; background: var(--accent); opacity: .45; }
.g-gear { font-weight: 300; font-size: 30px; line-height: 1; min-width: 20px; text-align: right; }
.g-kmh { font-size: 22px; font-family: var(--font-mono); min-width: 52px; text-align: right; font-variant-numeric: tabular-nums; }
.g-fire { display: flex; gap: 3px; margin-top: 6px; }
.g-fire span { width: 19px; height: 17px; display: grid; place-items: center; font: 500 10px var(--font-mono); color: var(--ink-3); border: 1px solid var(--rule); box-sizing: border-box; }
.g-slow { color: var(--ink-2); margin-top: 5px; }
.g-dots { display: inline-flex; gap: 6px; pointer-events: auto; }
.g-dot { width: 18px; height: 18px; border-radius: 50%; border: 1px solid var(--rule-2); padding: 0; cursor: pointer; pointer-events: auto; appearance: none; }
.g-dot[aria-pressed="true"] { outline: 2px solid var(--accent); outline-offset: 2px; }
.g-load { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: var(--ink-2); opacity: 0; transition: opacity .4s; pointer-events: none; text-align: center; }
.g-load.on { opacity: 1; }
.g-pick { position: absolute; inset: 0; z-index: 6; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; background: var(--veil); pointer-events: auto; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
.g-pick[hidden] { display: none !important; }
.g-pick h2 { margin: 0; font-weight: 300; font-size: 34px; }
.g-cards { display: flex; gap: 18px; flex-wrap: wrap; justify-content: center; padding: 0 24px; }
.g-card { appearance: none; width: min(440px, 84vw); padding: 0 0 16px; text-align: left; border: 1px solid var(--rule-2); background: var(--sheet); color: var(--ink); cursor: pointer; transition: border-color .2s, transform .25s; }
.g-card:hover, .g-card:focus-visible { border-color: var(--accent); transform: translateY(-4px); }
.g-card[aria-current="true"] { border-top: 2px solid var(--accent); }
.g-card img, .g-card .ph { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; background: linear-gradient(#22262c, #0d0f12); }
.g-card h3 { margin: 14px 18px 4px; font-weight: 300; font-size: 25px; }
.g-card p { margin: 0 18px; color: var(--ink-2); font-size: 13px; }
.g-card dl { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 14px; margin: 12px 18px 0; font-size: 12px; }
.g-card dt { color: var(--ink-2); } .g-card dd { margin: 0; text-align: right; font-family: var(--font-mono); font-size: 11.5px; }
@media (max-width: 760px) { .gar .title { font-size: 28px; } .g-hud { min-width: 0; } .g-bar { width: 170px; } .g-fire { display: none; } .g-rpm { font-size: 24px; } .gar .bar { gap: 8px 10px; } }
`;
const svg = (d, w = 14) => { const t = document.createElement('span'); t.innerHTML = `<svg width="${w}" height="${w}" viewBox="0 0 16 16" aria-hidden="true">${d}</svg>`; return t.firstChild; };
const P = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;

export function buildDom(cars, on) {
  if (!document.getElementById('garage-css')) { const s = document.createElement('style'); s.id = 'garage-css'; s.textContent = CSS; document.head.append(s); }
  const E = {}, btn = (label, fn, cls = '', attrs = {}) => h('button', { type: 'button', class: `btn ${cls}`, onclick: fn, ...attrs }, label), seg = (items, fn, label) => { const el = h('div', { class: 'seg', role: 'group', 'aria-label': label }); for (const [v, t, title, num] of items) el.append(h('button', { type: 'button', 'data-v': v, class: num ? 'num' : undefined, title, 'aria-pressed': 'false', onclick: () => fn(v) }, t)); el.set = (v) => { for (const b of el.children) b.setAttribute('aria-pressed', String(b.dataset.v === String(v))); }; return el; };
  const tgl = (label, fn, title) => { const b = h('button', { type: 'button', class: 'btn tgl', 'aria-pressed': 'false', title, onclick: fn }, label); b.set = (v) => b.setAttribute('aria-pressed', String(!!v)); return b; };
  E.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); E.svg.setAttribute('class', 'leaders'); E.labels = h('div', { class: 'labels' });
  E.title = h('h1', { class: 'title' }); E.sub = h('p', { class: 'sub caps' });
  E.rpm = h('span', { class: 'g-rpm' }, '0'); E.fill = h('i'); E.red = h('b'); E.gear = h('span', { class: 'g-gear' }, 'N'); E.kmh = h('span', { class: 'g-kmh' }, '0'); E.fire = h('div', { class: 'g-fire', title: 'Cylinders in firing order; each one lights as it fires' }); E.slow = h('div', { class: 'g-slow caps' });
  E.top = h('header', { class: 'top chrome' }, h('div', { class: 'hud-l' }, E.title, E.sub), h('section', { class: 'hud-r g-hud', 'aria-label': 'Engine' }, h('div', { class: 'g-line' }, E.rpm, h('span', { class: 'g-unit caps' }, 'rpm')), h('div', { class: 'g-bar' }, E.fill, E.red), h('div', { class: 'g-line' }, h('span', { class: 'g-unit caps' }, 'Gear'), E.gear, E.kmh, h('span', { class: 'g-unit caps' }, 'km/h')), E.fire, E.slow));
  E.zoom = h('div', { class: 'zoom chrome', role: 'group', 'aria-label': 'Zoom' }, btn('+', () => on.zoom(0.8), 'icon', { 'aria-label': 'Zoom in', title: 'Zoom in (+)' }), btn('−', () => on.zoom(1.25), 'icon', { 'aria-label': 'Zoom out', title: 'Zoom out (−)' }), btn(svg(P('M13.2 8.6A5.2 5.2 0 1 1 11.6 4') + P('M12.4 1.4v3.4H9')), () => on.reset(), 'icon', { 'aria-label': 'Reset view', title: 'Reset view (0)' }));
  E.carName = h('span', { class: 'box-name' });
  E.view = seg([['exterior', 'Car', 'The whole car (1)'], ['xray', 'X-ray', 'Look through the body at the running gear (2)'], ['engine', 'Engine', 'The engine on its own, opened up (3)'], ['drive', 'Drivetrain', 'Clutch, gearbox and axle (4)'], ['cabin', 'Cabin', 'Inside (5)']], on.view, 'View');
  E.cut = tgl('Cutaway', on.cut, 'Open the castings (C)'); E.lab = tgl('Labels', on.labels, 'Labels (L)'); E.doors = tgl('Doors', on.doors, 'Open the doors (O)');
  E.explode = h('input', { type: 'range', min: 0, max: 100, step: 1, value: 0, 'aria-label': 'Explode amount' }); E.explode.addEventListener('input', () => on.explode(E.explode.value / 100)); E.exv = h('span', { class: 'val mono' }, '0%');
  E.run = seg([['idle', 'Idle', 'Engine idling'], ['drive', 'Drive', 'Pull through the gears (D)']], on.run, 'Engine'); E.rev = btn('Accelerate', null, '', { title: 'Hold: revs the engine in neutral, drives the car in gear (↑ or R)' }); E.sound = tgl('Sound', () => on.sound(), 'Engine sound, computed from the firing order (M)'); E.brake = btn('Brake', null, '', { title: 'Hold to brake (↓)' }); E.brake.addEventListener('pointerdown', () => on.brake(true)); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) E.brake.addEventListener(n, () => on.brake(false)); E.rev.addEventListener('pointerdown', () => on.rev(true)); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) E.rev.addEventListener(n, () => on.rev(false));
  E.down = btn('−', () => on.shift(-1), 'icon', { title: 'Shift down (←)', 'aria-label': 'Shift down' }); E.up = btn('+', () => on.shift(1), 'icon', { title: 'Shift up (→)', 'aria-label': 'Shift up' });
  E.time = seg([[500, '1/500', 'Very slow motion', 1], [60, '1/60', 'One second here is a sixtieth of a second in the engine', 1], [10, '1/10', 'Ten times slower than life', 1], [1, 'Real', 'True speed: too fast for the eye']], (v) => on.slow(Number(v)), 'Speed'); E.paints = h('div', { class: 'g-dots', role: 'group', 'aria-label': 'Paint' });
  E.bar = h('nav', { class: 'bar chrome', 'aria-label': 'Controls' },
    h('div', { class: 'grp' }, btn([svg(P('M1.5 13.5V6L8 2.2 14.5 6v7.5M3.8 13.5V8.2h8.4v5.3M3.8 10.4h8.4'), 16), h('span', null, 'Garage'), E.carName].reduce((f, c) => { f.append(c); return f; }, document.createDocumentFragment()), on.garage, 'box-btn', { title: 'Choose a car (G)' }), E.view),
    h('div', { class: 'grp' }, E.cut, E.lab, E.doors), h('label', { class: 'grp grp-explode' }, h('span', { class: 'grp-cap caps' }, 'Explode'), E.explode, E.exv),
    h('div', { class: 'grp' }, h('span', { class: 'grp-cap caps' }, 'Engine'), E.run, E.rev, E.brake, E.down, E.up, E.sound), h('div', { class: 'grp' }, h('span', { class: 'grp-cap caps' }, 'Speed'), E.time), h('div', { class: 'grp' }, h('span', { class: 'grp-cap caps' }, 'Paint'), E.paints),
    h('div', { class: 'grp' }, btn('Watches', on.watches, '', { title: 'Back to the watches (B)' }), btn('Wallpaper', on.wall, '', { title: 'Back to the wallpaper (Space)' }), btn(svg(P('M5.2 3.4a5.6 5.6 0 1 0 5.6 0') + P('M8 1.4v6.2')), on.power, 'icon', { title: 'Switch the wallpaper off (P)', 'aria-label': 'Switch the wallpaper off' })));
  E.pCat = h('span', { class: 'panel-cat caps' }); E.pName = h('h2', { class: 'panel-name' }); E.pDesc = h('p', { class: 'panel-desc' }); E.pFacts = h('tbody'); E.panel = h('aside', { class: 'panel chrome', 'aria-hidden': 'true', inert: true }, h('div', { class: 'panel-head' }, E.pCat, h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Close', onclick: () => on.select(null) }, '×')), E.pName, E.pDesc, h('table', { class: 'facts' }, E.pFacts), h('div', { class: 'panel-actions' }, btn('Focus', () => on.focus())));
  E.capN = h('div', { class: 'caption-n' }); E.capD = h('p', { class: 'caption-d' }); E.cap = h('div', { class: 'caption', 'aria-live': 'polite' }, h('div', { class: 'caption-k caps' }, 'In focus'), E.capN, E.capD);
  E.hint = h('div', { class: 'hint caps', role: 'status' }, 'Click anywhere to explore'); E.load = h('div', { class: 'g-load caps' }, 'Rolling the car in…');
  E.cards = h('div', { class: 'g-cards' }); E.pick = h('div', { class: 'g-pick', role: 'dialog', 'aria-label': 'Garage', hidden: true }, h('h2', null, 'Garage'), E.cards, h('div', { class: 'grp' }, btn('Watch box', on.watches), btn('Close', () => on.garage(false))));
  for (const c of cars) { const thumb = document.getElementById(`thumb-${c.id}`)?.textContent?.trim(); E.cards.append(h('button', { type: 'button', class: 'g-card', 'data-id': c.id, onclick: () => on.pick(c.id) }, thumb ? h('img', { src: thumb, alt: '' }) : h('div', { class: 'ph' }), h('h3', null, c.title), h('p', null, `${c.subtitle} · ${c.years}`), h('dl', null, ...Object.entries(c.facts).flatMap(([k, v]) => [h('dt', null, k), h('dd', null, v)])))); }
  E.root = h('div', { id: 'garage', class: 'ui gar', hidden: true }, E.svg, E.labels, E.top, E.zoom, E.bar, E.panel, E.cap, E.hint, E.load, E.pick);
  document.body.append(E.root); return E;
}
