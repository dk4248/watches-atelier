import * as THREE from 'three';
import { createFloor } from '../garage/floor.js';
import { boxModel } from '../box/box.js';

// The collector's garage: a brick hall with a glass roof strip, bays left and right of an aisle, and a
// workbench at the far end with the watch box on it. Units are millimetres, y up, the aisle runs along -z.
// Everything built here is lit by one small formula in the shader (tubes over the bays, bench lamp, roof
// light), so the light can move from bay to bay without a single shadow map.
export const HALL = { x: 7400, z0: 10800, z1: -12600, h: 4700, bench: [0, 940, -11750] };
export const MAX_BAYS = 6;
// bay k: where the car stands and which way its nose points (towards the aisle and the door)
export function bayAt(k) { const side = k % 2 ? 1 : -1, row = Math.floor(k / 2); return { x: side * 3850, z: 700 - row * 4350, turn: side < 0 ? Math.PI + 0.72 : -0.72, side }; }

const LIGHT = /* glsl */`
uniform vec4 uBay[${MAX_BAYS}]; uniform vec3 uTube; uniform vec3 uSky; uniform vec3 uBenchC; uniform float uBench; uniform vec3 uAmb;
vec3 hallLight(vec3 p, vec3 n) {
  vec3 c = uAmb * (0.62 + 0.38 * n.y);
  for (int i = 0; i < ${MAX_BAYS}; i++) { vec3 a = vec3(uBay[i].x, 4050.0, uBay[i].z); a.x += clamp(p.x - a.x, -1500.0, 1500.0); vec3 d = a - p; float r = length(d) / 1000.0; d = normalize(d); c += uTube * uBay[i].w * max(dot(n, d) * 0.85 + 0.15, 0.0) * (0.25 + 0.75 * max(d.y, 0.0)) * 34.0 / (3.6 + r * r); }
  vec3 s = vec3(clamp(p.x, -900.0, 900.0), ${(HALL.h + 300).toFixed(1)}, p.z) - p; float sr = length(s) / 1000.0; c += uSky * max(dot(n, normalize(s)) * 0.8 + 0.2, 0.0) * 4.4 / (2.0 + sr * sr * 0.55);
  vec3 b = vec3(${(HALL.bench[0] - 620).toFixed(1)}, 1430.0, ${(HALL.bench[2] + 60).toFixed(1)}) - p; float br = length(b) / 1000.0; c += uBenchC * uBench * max(dot(n, normalize(b)) * 0.8 + 0.2, 0.0) * 1.15 / (0.2 + br * br);
  float corner = min(min(${HALL.x.toFixed(1)} - abs(p.x), p.z - ${HALL.z1.toFixed(1)}), min(p.y, ${HALL.h.toFixed(1)} - p.y) + 260.0); c *= 0.55 + 0.45 * smoothstep(0.0, 900.0, corner);
  return c;
}
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * 0.5 + vn(p * 2.13) * 0.27 + vn(p * 4.41) * 0.15 + vn(p * 9.1) * 0.08; }`;
const VERT = 'varying vec3 vP; varying vec3 vN; varying vec3 vC; attribute vec3 color; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vC = color; gl_Position = projectionMatrix * viewMatrix * w; }';
const END = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';

export function createHall(renderer, { watches = 4 } = {}) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050608);
  const U = { uBay: { value: Array.from({ length: MAX_BAYS }, (_, k) => { const b = bayAt(k); return new THREE.Vector4(b.x, 0, b.z, 0); }) }, uTube: { value: new THREE.Color(0xfff3e2) }, uSky: { value: new THREE.Color(0x223044) }, uBenchC: { value: new THREE.Color(0xffdcb8) }, uBench: { value: 1 }, uAmb: { value: new THREE.Color(0x0a0c10) } };
  const shader = (body, extra = {}, opt = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...extra }, vertexShader: VERT, fragmentShader: `varying vec3 vP; varying vec3 vN; varying vec3 vC; ${LIGHT} ${body}`, ...opt });

  // ---------------------------------------------------------------- floor: polished concrete that mirrors the cars
  const mirror = createFloor(renderer, { res: 1024 }); mirror.mat.uniforms.k.value = 1;
  const marks = document.createElement('canvas'); marks.width = 1024; marks.height = 1640; const mt = new THREE.CanvasTexture(marks); mt.anisotropy = 8;
  const floorMat = shader(`uniform sampler2D tR; uniform mat4 mR; uniform sampler2D tM; uniform float uMir;
    void main(){ vec2 q = vP.xz / 1000.0; float n = fbm(q * 0.9), g = fbm(q * 14.0); vec3 alb = vec3(0.150, 0.148, 0.145) * (0.72 + 0.5 * n) * (0.93 + 0.14 * g);
      vec2 j = abs(fract(vP.xz / vec2(3700.0, 4750.0) + vec2(0.5, 0.02)) - 0.5) * vec2(3700.0, 4750.0); float seam = 1.0 - smoothstep(3.0, 7.0, min(j.x, j.y)); alb *= 1.0 - 0.55 * seam;
      vec2 mu = vec2((vP.x + ${HALL.x.toFixed(1)}) / ${(2 * HALL.x).toFixed(1)}, 1.0 - (vP.z - ${HALL.z1.toFixed(1)}) / ${(HALL.z0 - HALL.z1).toFixed(1)}); vec4 m = texture2D(tM, mu); alb = mix(alb, vec3(0.62, 0.60, 0.55), m.r * 0.75 * smoothstep(0.18, 0.5, g + 0.25));
      vec3 c = alb * hallLight(vP, vec3(0.0, 1.0, 0.0)) * (1.0 - m.g * 0.93);
      vec4 r4 = mR * vec4(vP, 1.0); vec2 uv = r4.xy / r4.w; vec3 V = normalize(cameraPosition - vP); float fr = 0.10 + 0.90 * pow(1.0 - max(V.y, 0.0), 4.0); vec3 r = vec3(0.0); float w = 0.0, spread = 0.0016 + 0.003 * n;
      for (int a = -2; a <= 2; a++) for (int b = -2; b <= 2; b++) { float k = 1.0 / (1.0 + float(a * a + b * b)); r += textureLod(tR, uv + vec2(float(a) * 0.7, float(b)) * spread, 1.4 + n).rgb * k; w += k; }
      c += r / w * fr * (0.62 - 0.22 * n) * uMir * (1.0 - 0.5 * seam) * (1.0 - m.g * 0.6);
      gl_FragColor = vec4(c, 1.0); ${END} }`, { tR: mirror.mat.uniforms.tR, mR: mirror.mat.uniforms.mR, tM: { value: mt }, uMir: { value: 1 } });
  const plane = (w, d) => { const g = new THREE.PlaneGeometry(w, d); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); return g; };
  const floor = new THREE.Mesh(plane(2 * HALL.x, HALL.z0 - HALL.z1), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.z = (HALL.z0 + HALL.z1) / 2; scene.add(floor);
  function paintMarks(cars) { // r = painted lines, g = soft shadows under things
    const g = marks.getContext('2d'), k = marks.width / (2 * HALL.x), X = (x) => (x + HALL.x) * k, Z = (z) => (z - HALL.z1) * (marks.height / (HALL.z0 - HALL.z1)); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, marks.width, marks.height); g.globalCompositeOperation = 'lighter';
    g.strokeStyle = '#f00'; g.lineWidth = 7; for (const s of [-1, 1]) for (let r = 0; r <= 3; r++) { const z = 700 + 2175 - r * 4350; g.beginPath(); g.moveTo(X(s * 1500), Z(z + 900)); g.lineTo(X(s * 7100), Z(z - 3400)); g.stroke(); } // slanted bays
    const blob = (cx, cz, w, d, turn, a, blur) => { g.save(); g.translate(X(cx), Z(cz)); g.rotate(turn); g.filter = `blur(${blur}px)`; g.fillStyle = `rgba(0,255,0,${a})`; g.beginPath(); g.roundRect((-w / 2) * k, (-d / 2) * k, w * k, d * k, 20); g.fill(); g.restore(); };
    for (const c of cars) { blob(c.x, c.z, c.len + 80, c.wid + 40, -c.turn, 0.62, 13); blob(c.x, c.z, c.len - 420, c.wid - 260, -c.turn, 0.75, 6); }
    blob(0, HALL.bench[2] - 60, 3700, 860, 0, 0.8, 12); mt.needsUpdate = true;
  }

  // ---------------------------------------------------------------- walls
  const brick = shader(`uniform float uKind; void main(){ vec3 n = normalize(vN); vec2 q = abs(n.x) > 0.5 ? vec2(vP.z, vP.y) : vec2(vP.x, vP.y); vec2 b = q / vec2(250.0, 78.0); float row = floor(b.y); b.x += mod(row, 2.0) * 0.5; vec2 id = vec2(floor(b.x), row), f = fract(b); vec2 e = min(f, 1.0 - f) * vec2(250.0, 78.0);
      float pix = length(fwidth(q)); float mortar = 1.0 - smoothstep(4.0, 7.0 + pix, min(e.x, e.y)); float tone = h21(id); vec3 br = mix(vec3(0.165, 0.094, 0.072), vec3(0.25, 0.155, 0.118), tone) * (0.75 + 0.5 * fbm(q / 60.0)); br = mix(br, vec3(0.115, 0.078, 0.066), step(0.93, tone)); vec3 alb = mix(br, vec3(0.19, 0.18, 0.165), mortar * 0.8);
      float dado = smoothstep(1196.0, 1204.0, q.y); alb = mix(vec3(0.052, 0.060, 0.062) * (0.85 + 0.3 * fbm(q / 90.0)), alb, dado); alb *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 14.0, abs(q.y - 1200.0)));
      gl_FragColor = vec4(alb * hallLight(vP, n), 1.0); ${END} }`, { uKind: { value: 0 } });
  const wall = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(plane(w, h), brick); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m; };
  const L = HALL.z0 - HALL.z1, zc = (HALL.z0 + HALL.z1) / 2; wall(L, HALL.h, -HALL.x, HALL.h / 2, zc, Math.PI / 2); wall(L, HALL.h, HALL.x, HALL.h / 2, zc, -Math.PI / 2); wall(2 * HALL.x, HALL.h, 0, HALL.h / 2, HALL.z1, 0); wall(2 * HALL.x, HALL.h, 0, HALL.h / 2, HALL.z0, Math.PI);

  // ---------------------------------------------------------------- everything else: merged boxes and cylinders, coloured per vertex
  const solids = { P: [], N: [], C: [], I: [] };
  const push = (g, c, m) => { const col = new THREE.Color(c), n0 = solids.P.length / 3; if (m) g.applyMatrix4(m); const p = g.attributes.position, n = g.attributes.normal, ix = g.index; for (let v = 0; v < p.count; v++) { solids.P.push(p.getX(v), p.getY(v), p.getZ(v)); solids.N.push(n.getX(v), n.getY(v), n.getZ(v)); solids.C.push(col.r, col.g, col.b); } if (ix) for (let k = 0; k < ix.count; k++) solids.I.push(n0 + ix.getX(k)); else for (let k = 0; k < p.count; k++) solids.I.push(n0 + k); g.dispose(); };
  const box = (w, h, d, x, y, z, c, ry = 0) => push(bevelBox(w, h, d, Math.min(6, w / 5, h / 5, d / 5)), c, new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));
  const cyl = (r, len, x, y, z, c, axis = 'y', r2 = r, seg = 28) => { const g = new THREE.CylinderGeometry(r2, r, len, seg), m = new THREE.Matrix4(); if (axis === 'x') m.makeRotationZ(Math.PI / 2); if (axis === 'z') m.makeRotationX(Math.PI / 2); m.setPosition(x, y, z); push(g, c, m); };
  const torus = (R, r, x, y, z, c, axis = 'y') => { const g = new THREE.TorusGeometry(R, r, 18, 48), m = new THREE.Matrix4(); if (axis === 'y') m.makeRotationX(Math.PI / 2); if (axis === 'x') m.makeRotationY(Math.PI / 2); m.setPosition(x, y, z); push(g, c, m); };
  const STEEL = 0x24272b, WOOD = 0x6b4426, IRON = 0x15171a;
  for (let z = HALL.z1 + 1500; z < HALL.z0; z += 2375) { // portal frames with a roof lattice
    for (const s of [-1, 1]) { box(180, HALL.h, 14, s * (HALL.x - 110), HALL.h / 2, z - 84, IRON); box(180, HALL.h, 14, s * (HALL.x - 110), HALL.h / 2, z + 84, IRON); box(14, HALL.h, 160, s * (HALL.x - 110), HALL.h / 2, z, IRON); }
    box(2 * HALL.x, 16, 150, 0, HALL.h - 40, z, IRON); box(2 * HALL.x, 16, 150, 0, HALL.h - 470, z, IRON); for (let x = -HALL.x; x < HALL.x - 10; x += 740) { const a = Math.atan2(430, 740), up = Math.round((x + HALL.x) / 740) % 2 ? 1 : -1; push(bevelBox(850, 40, 40, 4), IRON, new THREE.Matrix4().makeRotationZ(a * up).setPosition(x + 370, HALL.h - 255, z)); }
  }
  // workbench: thick oak top on a steel frame with drawers, pegboard with tools behind
  const [bx, by, bz] = HALL.bench; for (let k = 0; k < 6; k++) box(3400, 58, 122, bx, by - 29, bz - 310 + k * 124, k % 2 ? 0x6e5038 : 0x634732);
  for (const x of [-1640, -560, 560, 1640]) for (const z of [-300, 300]) box(70, by - 58, 70, bx + x, (by - 58) / 2, bz + z, STEEL); box(3300, 40, 620, bx, 200, bz, STEEL);
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { box(960, 158, 560, bx + s * 1100, 780 - k * 168, bz + 20, 0x5e1216); box(420, 14, 26, bx + s * 1100, 820 - k * 168, bz + 312, 0x9aa0a6); }
  box(3300, 1250, 24, bx, 1720, HALL.z1 + 60, 0x353a3b); box(3360, 40, 44, bx, 2360, HALL.z1 + 66, 0x4a2f1b); box(3360, 40, 44, bx, 1080, HALL.z1 + 66, 0x4a2f1b);
  const tz = HALL.z1 + 90; for (let k = 0; k < 9; k++) { const x = bx - 1480 + k * 92, l = 330 - k * 24; cyl(9, l, x, 2150 - l / 2, tz, 0xa8adb2); torus(20 - k, 7, x, 2150, tz, 0xa8adb2, 'z'); torus(20 - k, 7, x, 2150 - l, tz, 0xa8adb2, 'z'); }
  for (let k = 0; k < 7; k++) { const x = bx + 640 + k * 118; cyl(7, 190, x, 1930, tz, 0xb9bdc1); cyl(19, 120, x, 2085, tz, k % 2 ? 0x9b1c1f : 0x1d4f86, 'y', 15); } for (let k = 0; k < 5; k++) { cyl(13, 250, bx + 780 + k * 170, 1500, tz, 0x7c5230); box(110, 44, 42, bx + 780 + k * 170, 1640, tz + 6, 0x8b9096); }
  // desk lamp
  const lx = bx - 760; cyl(95, 22, lx, by + 11, bz - 60, 0x1b1d20); cyl(10, 420, lx - 60, by + 220, bz - 60, 0x9a7a3e); push(new THREE.CylinderGeometry(9, 9, 300, 16), 0x9a7a3e, new THREE.Matrix4().makeRotationZ(-1.05).setPosition(lx + 62, by + 482, bz - 60)); cyl(120, 120, lx + 150, by + 520, bz - 60, 0x1f4b3a, 'y', 45);
  // stool, tool cabinet, tyre stacks, shelves with boxes, an air line along the wall
  cyl(190, 60, bx + 420, 640, bz + 820, 0x3a2015); cyl(30, 600, bx + 420, 320, bz + 820, 0x8f959b); cyl(230, 26, bx + 420, 16, bz + 820, 0x8f959b);
  for (const [x, z, n] of [[-5900, -11600, 4], [-5150, -11750, 3], [5650, -11650, 4]]) for (let k = 0; k < n; k++) { torus(255, 105, x, 118 + k * 222, z, 0x0e0f10); cyl(168, 150, x, 118 + k * 222, z, 0x2a2d31); }
  box(1050, 1050, 520, -3150, 640, -12200, 0x7a1418); for (let k = 0; k < 6; k++) { box(960, 6, 8, -3150, 330 + k * 150, -11938, 0x2b0709); box(700, 12, 20, -3150, 420 + k * 145, -11930, 0xa9aeb3); } for (const s of [-1, 1]) cyl(60, 50, -3150 + s * 420, 62, -12050, 0x111213, 'x');
  for (const y of [420, 1080, 1740, 2400]) box(2300, 36, 560, 3500, y, -12240, 0x34383d); for (const x of [2380, 4620]) for (const z of [-12490, -11990]) box(46, 2500, 46, x, 1250, z, 0x34383d);
  const R = mulberry(7), CB = [0x8a6a45, 0x7c5c3a, 0x26364a, 0x4f1518, 0x3c4146, 0x9a917f]; for (const y of [438, 1098, 1758]) { let x = 2440; while (x < 4300) { const w = 190 + R() * 330, h = 160 + R() * 330; if (x + w > 4590) break; box(w, h, 360 + R() * 90, x + w / 2, y + h / 2, -12230, CB[Math.floor(R() * CB.length)], (R() - 0.5) * 0.1); x += w + 24 + R() * 60; } }
  for (const s of [-1, 1]) { cyl(16, L - 400, s * (HALL.x - 230), 3300, zc, s > 0 ? 0x1d4f86 : 0x7c1a1d, 'z'); cyl(34, L - 400, s * (HALL.x - 260), 3520, zc, 0x6d7176, 'z'); }
  // rolling door at the entrance
  for (let k = 0; k < 26; k++) box(6200, 128, 30, 0, 90 + k * 140, HALL.z0 - 40, k % 2 ? 0x3b4045 : 0x363b40);
  { // lamp housings over every bay, hanging from the frames
    for (let k = 0; k < MAX_BAYS; k++) { const b = bayAt(k); box(3000, 60, 190, b.x, 4120, b.z, 0x1a1c1f); for (const s of [-1, 1]) cyl(5, 600, b.x + s * 1300, 4440, b.z, 0x5a5e63); }
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(solids.P, 3)); sg.setAttribute('normal', new THREE.Float32BufferAttribute(solids.N, 3)); sg.setAttribute('color', new THREE.Float32BufferAttribute(solids.C, 3)); sg.setIndex(solids.I);
  const solidMat = shader(`void main(){ vec3 n = normalize(vN), V = normalize(cameraPosition - vP); float g = fbm(vP.xz / 40.0 + vP.y / 55.0); vec3 l = hallLight(vP, n), rl = hallLight(vP, reflect(-V, n)); float fr = 0.03 + 0.4 * pow(1.0 - max(dot(n, V), 0.0), 5.0); gl_FragColor = vec4(vC * l * (0.82 + 0.36 * g) + rl * fr * 0.22, 1.0); ${END} }`);
  scene.add(new THREE.Mesh(sg, solidMat));
  const ceil = new THREE.Mesh(plane(2 * HALL.x, L), shader(`void main(){ float rib = 0.75 + 0.25 * smoothstep(0.1, 0.25, abs(fract(vP.x / 300.0) - 0.5)); gl_FragColor = vec4(vec3(0.055, 0.058, 0.062) * rib * hallLight(vP - vec3(0.0, 400.0, 0.0), vec3(0.0, -1.0, 0.0)), 1.0); ${END} }`)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, HALL.h + 60, zc); scene.add(ceil);

  // ---------------------------------------------------------------- glowing things
  const glow = (g, m) => { const o = new THREE.Mesh(g, m); scene.add(o); return o; };
  const tubes = Array.from({ length: MAX_BAYS }, (_, k) => { const b = bayAt(k), m = new THREE.MeshBasicMaterial({ color: 0x000000 }), o = glow(new THREE.BoxGeometry(2860, 12, 120), m); o.position.set(b.x, 4084, b.z); return m; });
  const bulb = glow(new THREE.SphereGeometry(42, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffc98a })); bulb.position.set(lx + 150, by + 462, bz - 60);
  // the glass roof strip shows the sky of the hour
  const sky = shader(`uniform vec3 uZen; uniform vec3 uHor; uniform float uStar; uniform float uT; void main(){ vec2 q = vP.xz / 1000.0; float bar = smoothstep(0.018, 0.03, min(abs(fract(q.x / 0.9 + 0.5) - 0.5) * 0.9, abs(fract(q.y / 1.1875) - 0.5) * 1.1875)); vec3 V = normalize(vP - cameraPosition); vec2 d = V.xz / max(V.y, 0.08); float cl = smoothstep(0.42, 0.85, fbm(d * 1.6 + uT * 0.004)); vec3 c = mix(uHor, uZen, clamp(V.y * 1.3, 0.0, 1.0)); c = mix(c, uHor * 1.25 + 0.01, cl * 0.45); vec2 s = floor(d * 70.0); float st = step(0.985, h21(s)) * (1.0 - smoothstep(0.1, 0.45, length(fract(d * 70.0) - 0.5))); c += st * uStar * (1.0 - cl) * (0.6 + 0.4 * sin(uT * 2.0 + h21(s + 3.0) * 40.0)); gl_FragColor = vec4(c * bar, 1.0); ${END} }`, { uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uStar: { value: 0 }, uT: { value: 0 } });
  const roof = new THREE.Mesh(plane(2700, L), sky); roof.rotation.x = Math.PI / 2; roof.position.set(0, HALL.h + 40, zc); scene.add(roof);

  // wall clock over the bench, showing the real time
  const cg = new THREE.Group(); cg.position.set(0, 3080, HALL.z1 + 70); scene.add(cg); const fc = document.createElement('canvas'); fc.width = fc.height = 512; const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; ft.anisotropy = 8;
  { const g = fc.getContext('2d'); g.fillStyle = '#efe9da'; g.fillRect(0, 0, 512, 512); g.translate(256, 256); for (let k = 0; k < 60; k++) { g.save(); g.rotate((k / 60) * 2 * Math.PI); g.fillStyle = '#17181a'; g.fillRect(k % 5 ? -2 : -6, -236, k % 5 ? 4 : 12, k % 5 ? 16 : 40); g.restore(); } g.font = '500 25px Jost, sans-serif'; g.textAlign = 'center'; g.fillText('ATELIER', 0, -92); }
  const faceMat = new THREE.MeshBasicMaterial({ map: ft }), face = new THREE.Mesh(new THREE.CircleGeometry(330, 64), faceMat); cg.add(face); const rim = new THREE.Mesh(new THREE.TorusGeometry(338, 24, 16, 72), new THREE.MeshBasicMaterial({ color: 0x0d0e10 })); cg.add(rim);
  const hand = (w, l, c, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, l + 50).translate(0, l / 2 - 25, 0), new THREE.MeshBasicMaterial({ color: c })); o.position.z = z; cg.add(o); return o; }; const hh = hand(20, 170, 0x131416, 4), mh = hand(14, 262, 0x131416, 7), sh = hand(5, 280, 0xa81a1a, 10);

  // the watch box itself, closed, on the bench
  const wb = boxModel(watches); wb.group.position.set(bx + 60, by, bz + 60); scene.add(wb.group);
  const bl = new THREE.SpotLight(0xffc28a, 0, 2600, 0.95, 0.7, 1.2); bl.position.set(lx + 150, by + 470, bz - 40); bl.target.position.set(bx + 60, by, bz + 60); scene.add(bl, bl.target);

  // ---------------------------------------------------------------- light
  const DAY = [[0, 0x02040a, 0x0a1220, 0.05, 1], [5, 0x040814, 0x1a2036, 0.07, 0.8], [6.3, 0x26385c, 0xb58a72, 0.35, 0.1], [7.6, 0x3d6aa8, 0xe8c49a, 0.75, 0], [12, 0x3f7cc4, 0xbcd4e8, 1.15, 0], [16.4, 0x3a6fb0, 0xe0c9a0, 0.85, 0], [18, 0x303f68, 0xb9826a, 0.42, 0.05], [19.2, 0x0b1230, 0x503048, 0.13, 0.6], [21, 0x03060f, 0x0e1626, 0.06, 1], [24, 0x02040a, 0x0a1220, 0.05, 1]].map(([h, z, r, l, s]) => ({ h, z: new THREE.Color(z), r: new THREE.Color(r), l, s }));
  const hall = { scene, day: 0, tubes, box: wb, marks: paintMarks, mirror, floor, benchLight: bl,
    setHour(h) { let i = 0; while (i < DAY.length - 2 && h >= DAY[i + 1].h) i++; const a = DAY[i], b = DAY[i + 1], k = Math.min(1, Math.max(0, (h - a.h) / (b.h - a.h))); const u = sky.uniforms; u.uZen.value.lerpColors(a.z, b.z, k); u.uHor.value.lerpColors(a.r, b.r, k); u.uStar.value = a.s + (b.s - a.s) * k; const l = a.l + (b.l - a.l) * k; hall.day = l; U.uSky.value.lerpColors(u.uZen.value, u.uHor.value, 0.62).lerp(new THREE.Color(0.5, 0.52, 0.56).multiplyScalar(Math.min(1, l) * 0.8 + 0.03), 0.45).multiplyScalar(0.7 + l * 1.3); U.uAmb.value.setRGB(0.075, 0.082, 0.095).add(new THREE.Color().copy(U.uSky.value).multiplyScalar(0.10 + 0.12 * l)); faceMat.color.setScalar(0.24 + 0.5 * Math.min(1, l)); },
    // levels: 0..1 per bay; bench: 0..1
    light(levels, bench) { for (let k = 0; k < MAX_BAYS; k++) { const v = levels[k] || 0; U.uBay.value[k].w = v; tubes[k].color.setRGB(1, 0.95, 0.87).multiplyScalar(0.03 + v * 2.6); } U.uBench.value = 0.35 + 0.65 * bench; bl.intensity = 1.1e5 * (0.35 + 0.65 * bench); bulb.material.color.setRGB(1, 0.76, 0.48).multiplyScalar(0.9 + bench * 1.6); },
    tick(t) { sky.uniforms.uT.value = t % 4000; const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = d.getHours() + m / 60; sh.rotation.z = -(Math.floor(s) / 60) * 2 * Math.PI; mh.rotation.z = -(m / 60) * 2 * Math.PI; hh.rotation.z = -(h / 12) * 2 * Math.PI; return h; },
    reflect(camera, on) { floorMat.uniforms.uMir.value = on ? 1 : 0; if (on) { floor.visible = false; mirror.render(scene, camera); floor.visible = true; } },
  };
  return hall;
}

function mulberry(a) { return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// box with small chamfers, so edges catch the light
function bevelBox(w, h, d, r) {
  const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -b - r + r); s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 1, steps: 1 }); g.translate(0, 0, -Math.max(1, d - 2 * r) / 2); return g;
}
