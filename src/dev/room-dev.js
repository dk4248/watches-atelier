import * as THREE from 'three';
import { createStage } from '../core/stage.js';
import { createRoom } from '../room/index.js';
const stage = createStage(document.getElementById('stage')), onCar = async () => {}; onCar.pose = (d) => ({ t: [1300, 0, 600], az: 40, el: 8, d: 8000, fov: 28 });
const room = createRoom({ stage, onCar }); window.__room = room; window.THREE = THREE; const q = new URLSearchParams(location.search);
window.__run = (s, dt = 1 / 30) => { for (let k = 0; k < Math.round(s / dt); k++) room.frame(dt); };
room.open({ wallpaper: q.has('wall') }).then(() => { window.__run(0.2); window.__ready = true; let last = 0; if (!q.has('static')) requestAnimationFrame(function f(t) { room.frame(last ? (t - last) / 1000 : 0); last = t; requestAnimationFrame(f); }); });
