import * as THREE from 'three';

// Materials for the cars. Every finish is procedural and mapped in object space (triplanar), so the
// models carry no UVs. Meshes bring baked ambient occlusion in the vertex attribute `ao`.

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// periodic value noise on a size×size grid with `cells` cells
function noise(size, cells, seed) {
  const r = rng(seed), g = Float32Array.from({ length: cells * cells }, r), out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x / size) * cells, v = (y / size) * cells, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b);
    const G = (p, q) => g[((q % cells) + cells) % cells * cells + ((p % cells) + cells) % cells];
    out[y * size + x] = (G(i, j) * (1 - s) + G(i + 1, j) * s) * (1 - t) + (G(i, j + 1) * (1 - s) + G(i + 1, j + 1) * s) * t;
  }
  return out;
}
// height field → texture with xy = normal slope, z = roughness variation
function bumpTexture(h, size, strength, rough = null) {
  const d = new Uint8Array(size * size * 4), at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const nx = (at(x - 1, y) - at(x + 1, y)) * strength, ny = (at(x, y - 1) - at(x, y + 1)) * strength, k = (y * size + x) * 4;
    d[k] = 127.5 + 127.5 * Math.max(-1, Math.min(1, nx)); d[k + 1] = 127.5 + 127.5 * Math.max(-1, Math.min(1, ny)); d[k + 2] = 255 * (rough ? rough[y * size + x] : 0.5); d[k + 3] = 255 * Math.max(0, Math.min(1, h[y * size + x]));
  }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
const mix = (list) => { const n = list[0][0].length, o = new Float32Array(n); for (const [a, w] of list) for (let k = 0; k < n; k++) o[k] += a[k] * w; return o; };

function buildTextures() {
  const S = 256, T = {};
  T.cast = bumpTexture(mix([[noise(S, 64, 1), 0.55], [noise(S, 128, 2), 0.3], [noise(S, 24, 3), 0.35]]), S, 1.5, noise(S, 32, 4));
  T.fine = bumpTexture(mix([[noise(S, 128, 5), 0.6], [noise(S, 64, 6), 0.4]]), S, 1.0, noise(S, 16, 7));
  { // pebbled leather
    const h = new Float32Array(S * S), r = rng(33);
    for (let k = 0; k < 1500; k++) { const cx = r() * S, cy = r() * S, R = 3 + r() * 5; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R; if (d > 1) continue; const q = (((cy + y) | 0) + S) % S * S + (((cx + x) | 0) + S) % S; h[q] = Math.max(h[q], Math.sqrt(1 - d * d)); } }
    T.leather = bumpTexture(h, S, 0.9, h);
  }
  T.suede = bumpTexture(mix([[noise(S, 128, 8), 0.7], [noise(S, 20, 9), 0.5]]), S, 0.8, noise(S, 12, 10));
  { // carpet: short loops
    const h = new Float32Array(S * S), r = rng(5); for (let k = 0; k < h.length; k++) h[k] = r(); T.carpet = bumpTexture(mix([[h, 0.6], [noise(S, 64, 12), 0.6]]), S, 1.4, h);
  }
  { // fine brushing along v
    const n = new Float32Array(S), r = rng(9), h = new Float32Array(S * S); for (let k = 0; k < S; k++) n[k] = r(); const w = noise(S, 8, 13); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) h[y * S + x] = n[x] * 0.7 + w[y * S + x] * 0.3; T.brushed = bumpTexture(h, S, 0.5, h);
  }
  return T;
}

const VERT_HEAD = `
attribute float ao;
varying float vAo; varying vec3 vOP; varying vec3 vON;`;
const VERT_BODY = `
vAo = ao; vOP = position; vON = normal;`;
const FRAG_HEAD = `
varying float vAo; varying vec3 vOP; varying vec3 vON;
uniform float uGlow; uniform vec3 uGlowColor;
#ifdef CAR_DETAIL
uniform sampler2D dMap; uniform float dScale; uniform float dStr; uniform float dRough; uniform highp mat3 normalMatrix;
vec4 dTri; vec3 dPert;
void dSample(){ vec3 w = pow(abs(vON), vec3(5.0)); w /= (w.x + w.y + w.z + 1e-5); vec3 p = vOP * dScale;
  vec4 a = texture2D(dMap, p.yz), b = texture2D(dMap, p.xz), c = texture2D(dMap, p.xy);
  dTri = a * w.x + b * w.y + c * w.z;
  vec2 A = a.xy * 2.0 - 1.0, B = b.xy * 2.0 - 1.0, C = c.xy * 2.0 - 1.0;
  dPert = vec3(0.0, A.x, A.y) * w.x + vec3(B.x, 0.0, B.y) * w.y + vec3(C.x, C.y, 0.0) * w.z; }
#endif
#ifdef CAR_CARBON
uniform float cScale; uniform float cLift;
vec3 carbonTow(vec2 uv){ vec2 g = floor(uv), f = fract(uv) - 0.5; float o = mod(g.x + g.y, 4.0); bool warp = o < 1.5; float c = warp ? f.x : f.y; return vec3(warp ? 1.0 : 0.0, 1.0 - 4.0 * c * c, c); }
#endif`;

// Adds AO, detail and glow to a physical material. detail = { map, scale (1/mm), strength, rough }
function dress(mat, { detail = null, carbon = null, flake = 0, aoDirect = 0.45, glass = false } = {}) {
  mat.userData.u = { uGlow: { value: 0 }, uGlowColor: { value: new THREE.Color(0xff7a2f) } };
  mat.defines = { ...(mat.defines || {}) };
  if (detail) mat.defines.CAR_DETAIL = '';
  if (carbon) mat.defines.CAR_CARBON = '';
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mat.userData.u);
    if (detail) Object.assign(sh.uniforms, { dMap: { value: detail.map }, dScale: { value: detail.scale }, dStr: { value: detail.strength }, dRough: { value: detail.rough ?? 0.3 } });
    if (carbon) Object.assign(sh.uniforms, { cScale: { value: 1 / carbon.tow }, cLift: { value: carbon.lift ?? 1 } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>${VERT_HEAD}`).replace('#include <begin_vertex>', `#include <begin_vertex>${VERT_BODY}`);
    let f = sh.fragmentShader.replace('#include <common>', `#include <common>${FRAG_HEAD}`);
    if (detail) {
      f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n dSample(); roughnessFactor = clamp(roughnessFactor * mix(1.0, dTri.z * 2.0, dRough), 0.02, 1.0);')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(normal + normalMatrix * dPert * dStr);');
    }
    // metal flakes under the clear coat: tiny mirrors tilted at random, finer than a pixel from afar
    if (flake) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 fp = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6) * vOP * 3.1 + 9000.0; float fa = clamp(1.25 - length(fwidth(fp)) * 0.55, 0.0, 1.0); uvec3 fq = uvec3(fp) * 1664525u + 1013904223u; fq.x += fq.y * fq.z; fq.y += fq.z * fq.x; fq.z += fq.x * fq.y; fq ^= fq >> 16u; fq.x += fq.y * fq.z; fq.y += fq.z * fq.x; fq.z += fq.x * fq.y; vec3 fh = vec3(fq >> 8u) / 16777216.0 - 0.5;
        normal = normalize(normal + fh * (${flake.toFixed(3)} * fa * metalnessFactor * 2.2)); }`);
    if (carbon) {
      f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        vec3 cw = pow(abs(vON), vec3(8.0)); vec2 cuv = (cw.x > cw.y && cw.x > cw.z) ? vOP.yz : (cw.y > cw.z ? vOP.xz : vOP.xy);
        cuv = mat2(0.7071, -0.7071, 0.7071, 0.7071) * cuv * cScale; vec3 ct = carbonTow(cuv);
        float cfade = clamp(1.5 - fwidth(cuv.x) * 1.6, 0.0, 1.0);
        float cshade = mix(0.55, mix(0.32, 0.95, ct.x) * (0.55 + 0.45 * ct.y), cfade);
        diffuseColor.rgb *= cshade * cLift; roughnessFactor = mix(roughnessFactor, mix(0.34, 0.52, ct.x), cfade);`);
    }
    f = f.replace('#include <aomap_fragment>', `#include <aomap_fragment>
      { float a = vAo; float sa = clamp(pow(saturate(dot(geometryNormal, geometryViewDir)) + a, exp2(-16.0 * material.roughness - 1.0)) - 1.0 + a, 0.0, 1.0);
        reflectedLight.indirectDiffuse *= a; reflectedLight.indirectSpecular *= mix(sa, a, 0.35);
        reflectedLight.directDiffuse *= mix(1.0, a, ${aoDirect.toFixed(2)}); reflectedLight.directSpecular *= mix(1.0, a, ${aoDirect.toFixed(2)});
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= mix(1.0, sa, 0.8); clearcoatSpecularDirect *= mix(1.0, a, 0.4);
        #endif
      }`);
    if (glass) {
      f = f.replace('#include <opaque_fragment>', `
        vec3 gs = reflectedLight.directSpecular + reflectedLight.indirectSpecular; float ga = diffuseColor.a; float gl = max(gs.r, max(gs.g, gs.b));
        float fk = clamp(opacity / ${glass.toFixed(3)}, 0.0, 1.0); // 1 = solid, 0 = faded away
        gl_FragColor = vec4((reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance) * ga + gs * fk, clamp(ga + gl * 0.5 * fk, 0.0, 1.0));`);
    }
    f = f.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.rgb += uGlowColor * uGlow;');
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => `car|${detail ? 1 : 0}|${carbon ? 1 : 0}|${glass || 0}|${aoDirect}|${flake}`;
  return mat;
}

const P = (o) => new THREE.MeshPhysicalMaterial(o);

// name → factory; get(name, group) hands out one instance per group, so the body can fade without the engine
class Shelf {
  constructor() { this.f = new Map(); this.m = new Map(); }
  set(name, make) { this.f.set(name, make); }
  has(name) { return this.f.has(name); }
  get(name, group = '') { const k = `${name}|${group}`; let m = this.m.get(k); if (!m) { const f = this.f.get(name); if (!f) return null; m = f(); m.userData.base = { opacity: m.opacity, transparent: m.transparent, depthWrite: m.depthWrite }; m.userData.group = group; this.m.set(k, m); } return m; }
  each(name, fn) { for (const [k, m] of this.m) if (k.startsWith(`${name}|`)) fn(m); }
  group(g) { return [...this.m.values()].filter((m) => m.userData.group === g); }
}

export function createCarMaterials() {
  const T = buildTextures(), M = new Shelf();
  const D = {
    cast: { map: T.cast, scale: 1 / 26, strength: 0.42, rough: 0.35 }, castFine: { map: T.cast, scale: 1 / 14, strength: 0.25, rough: 0.3 },
    satin: { map: T.cast, scale: 1 / 61, strength: 0.035, rough: 0.12 }, plastic: { map: T.fine, scale: 1 / 9, strength: 0.16, rough: 0.2 },
    leather: { map: T.leather, scale: 1 / 17, strength: 0.24, rough: 0.3 }, suede: { map: T.suede, scale: 1 / 10, strength: 0.35, rough: 0.2 },
    carpet: { map: T.carpet, scale: 1 / 30, strength: 0.9, rough: 0.2 }, brushed: { map: T.brushed, scale: 1 / 22, strength: 0.12, rough: 0.5 }, rubber: { map: T.fine, scale: 1 / 14, strength: 0.12, rough: 0.25 },
  };
  const metal = (name, color, rough, detail = D.satin, extra = {}) => M.set(name, () => dress(P({ color, metalness: 1, roughness: rough, ...extra }), { detail }));
  const diel = (name, color, rough, detail = null, extra = {}) => M.set(name, () => dress(P({ color, metalness: 0, roughness: rough, ...extra }), { detail }));

  // --- metals
  metal('castAl', 0xb4b7ba, 0.5, D.cast); metal('castAlDark', 0x8b8f93, 0.52, D.cast); metal('castAlFine', 0xc3c6c9, 0.42, D.castFine);
  metal('machined', 0xb9bdc1, 0.3, D.brushed); metal('pistonAlloy', 0x74777b, 0.52, D.satin); metal('aluminium', 0xccd0d4, 0.32, D.satin); metal('polished', 0xe2e4e6, 0.08, null); metal('chrome', 0xe9ebee, 0.035, null);
  metal('steel', 0xb9bcc0, 0.26, D.satin); metal('forged', 0x9a9da1, 0.36, D.castFine); metal('ground', 0xd9dbdd, 0.12, null); metal('darkSteel', 0x6a6e73, 0.36, D.satin); metal('blackSteel', 0x26282b, 0.42, D.satin);
  metal('spring', 0x7d8794, 0.24, null); metal('titanium', 0x9d9891, 0.34, D.satin); metal('titaniumHeat', 0x8f8c98, 0.28, D.satin, { iridescence: 0.3, iridescenceIOR: 1.5, iridescenceThicknessRange: [260, 420] });
  metal('stainless', 0xbdbcb8, 0.27, D.satin); metal('stainlessHeat', 0xb6a68e, 0.28, D.satin, { iridescence: 0.22, iridescenceIOR: 1.5, iridescenceThicknessRange: [240, 380] });
  metal('castIron', 0x5b5753, 0.6, D.cast); metal('ironHot', 0x6b5449, 0.58, D.cast); metal('copper', 0xc77b52, 0.3, D.satin); metal('brass', 0xcda75e, 0.28, D.satin); metal('bronze', 0xa9834f, 0.35, D.satin); metal('gold', 0xd9b25c, 0.22, D.satin); metal('champagne', 0xcbb793, 0.4, D.castFine);
  metal('zinc', 0xc6c8c8, 0.34, D.satin); metal('foil', 0xd8dadd, 0.2, D.castFine);
  metal('satinSilver', 0xb4b6b9, 0.34, null); metal('satinTitan', 0x8d8a86, 0.4, null);
  // --- painted / plastic / rubber
  diel('sectionRed', 0xa31621, 0.42, D.satin, { clearcoat: 0.5, clearcoatRoughness: 0.3 }); diel('sectionBlue', 0x1c4f86, 0.42, D.satin, { clearcoat: 0.5, clearcoatRoughness: 0.3 });
  diel('gloss', 0x0b0b0c, 0.18, null, { clearcoat: 1, clearcoatRoughness: 0.04 }); diel('satinBlack', 0x141517, 0.42, D.plastic); diel('plastic', 0x1a1b1d, 0.55, D.plastic); diel('plasticGrey', 0x3b3d40, 0.5, D.plastic); diel('crinkle', 0x17181a, 0.62, D.cast); diel('charcoal', 0x26282b, 0.5, D.plastic);
  diel('rubber', 0x121314, 0.78, D.rubber); diel('tyre', 0x17181a, 0.82, D.rubber); diel('hose', 0x15161a, 0.6, D.rubber); diel('white', 0xe8e8e6, 0.45, null); diel('reservoir', 0xd9d6c6, 0.4, null, { transparent: true, opacity: 0.9 });
  diel('yellow', 0xe2b21c, 0.42, null); diel('red', 0xa81318, 0.35, null, { clearcoat: 0.7, clearcoatRoughness: 0.1 }); diel('blue', 0x18459c, 0.35, null, { clearcoat: 0.6, clearcoatRoughness: 0.1 }); diel('green', 0x2b6b3c, 0.45, null); diel('orange', 0xd9601a, 0.42, null); diel('ceramic', 0xece9e2, 0.3, null);
  diel('friction', 0x4b4037, 0.85, D.cast); diel('gasketGrey', 0x55585c, 0.6, null);
  // --- brakes
  metal('discIron', 0x9b9d9f, 0.34, D.brushed); diel('discCeramic', 0x3c3e41, 0.38, D.cast, { metalness: 0.35 });
  diel('caliper', 0x111214, 0.3, null, { clearcoat: 0.9, clearcoatRoughness: 0.08 }); diel('caliperRed', 0xa80f16, 0.3, null, { clearcoat: 0.9, clearcoatRoughness: 0.08 });
  M.set('wheel', () => dress(P({ color: 0xb8bbbf, metalness: 0.75, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }), {}));
  M.set('bbs', () => dress(P({ color: 0x9a968e, metalness: 0.92, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.05 }), {}));
  // --- cabin
  diel('leatherRed', 0xa3161b, 0.5, D.leather); diel('carpet2', 0x5e0f12, 1, D.carpet); diel('leather', 0x1b1a1a, 0.55, D.leather); diel('leather2', 0x9c1419, 0.5, D.leather); diel('leatherTan', 0x7b4a2a, 0.55, D.leather); diel('fabricRed', 0x9c1016, 0.94, D.suede, { sheen: 0.5, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xc8434a) }); diel('alcantara', 0x1d1d1f, 0.95, D.suede, { sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color(0x3a3b3f) }); diel('alcantara2', 0x3a3c40, 0.95, D.suede, { sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color(0x5a5b60) }); diel('carpet', 0x151517, 1, D.carpet); diel('stitch', 0xb9bcc2, 0.8, null); diel('stitchBlue', 0x3f66b0, 0.8, null); diel('stitchRed', 0xb01a1f, 0.8, null); diel('belt', 0x141416, 0.8, D.suede);
  // --- carbon
  M.set('carbon', () => dress(P({ color: 0x3a3d42, metalness: 0.55, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.04 }), { carbon: { tow: 2.6 } }));
  M.set('carbonMatte', () => dress(P({ color: 0x3a3d42, metalness: 0.5, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5 }), { carbon: { tow: 2.6 } }));
  M.set('carbonStructure', () => dress(P({ color: 0x2c2f33, metalness: 0.4, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.35 }), { carbon: { tow: 6 } }));
  // --- body
  M.set('paint', () => dress(P({ color: 0xe9ebec, metalness: 0, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.015, ior: 1.5 }), { flake: 0.3 }));
  M.set('paint2', () => dress(P({ color: 0x101113, metalness: 0.2, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.02 }), {}));
  M.set('dark', () => dress(new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.95, metalness: 0 }), {})); // light trap behind shut lines
  M.set('underbody', () => dress(P({ color: 0x101113, roughness: 0.75, metalness: 0 }), { detail: D.plastic }));
  M.set('mesh', () => dress(P({ color: 0x0d0e10, roughness: 0.4, metalness: 0.3 }), { detail: null }));
  // --- glass and lamps
  const glass = (name, color, opacity, extra = {}) => M.set(name, () => dress(P({ color, roughness: 0.0, metalness: 0, ior: 1.52, transparent: true, opacity, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, specularIntensity: 1, ...extra }), { glass: opacity, aoDirect: 0 }));
  glass('glass', 0x0a0f10, 0.32); glass('glassDark', 0x050607, 0.72); glass('lens', 0xffffff, 0.02, { specularIntensity: 0.55, envMapIntensity: 0.6 }); glass('lensRed', 0x8e0a0d, 0.62); glass('lensAmber', 0xc65a08, 0.5); glass('lensSmoke', 0x111214, 0.5); glass('crystal', 0xdfe8f0, 0.12); glass('tubeGlass', 0xcfe0ee, 0.1, { side: THREE.DoubleSide });
  M.set('frit', () => dress(P({ color: 0x050506, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.02 }), {}));
  const lamp = (name, color, k) => M.set(name, () => { const m = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, emissive: new THREE.Color(color), emissiveIntensity: k, roughness: 0.4 }); m.userData.k = k; return dress(m, {}); });
  lamp('ledWhite', 0xf2f6ff, 3.2); lamp('ledRed', 0xff1208, 2.6); lamp('ledAmber', 0xff8a10, 1.6); lamp('ledWarm', 0xffe2b0, 1.4); lamp('spark', 0xbfd4ff, 6);
  diel('ledOff', 0xdfe3e6, 0.2, null);

  // text painted on a canvas: { text | items, ring, font, color, bg, w, h, spacing }
  const decals = new Map();
  function decal(key, d) {
    const w = d.w || (d.ring ? 4096 : 1024), h = d.h || (d.ring ? 128 : 256), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    if (d.bg) { g.fillStyle = d.bg; g.fillRect(0, 0, w, h); }
    g.fillStyle = d.color || '#6b6e73'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const put = (t, x, y, size) => { g.font = d.font || `600 ${size}px Jost, sans-serif`; if ('letterSpacing' in g) g.letterSpacing = `${d.spacing ?? 6}px`; g.fillText(t, x, y); };
    if (d.dynamic === 'gauge') { /* painted live by gauge.js */ } else if (d.ring) d.items.forEach((t, k) => put(t, ((k + 0.5) / d.items.length) * w, h * 0.5, /^\d/.test(t) ? h * 0.42 : h * 0.72)); else (Array.isArray(d.text) ? d.text : [d.text]).forEach((t, k, a) => put(t, w / 2, (h * (k + 0.5)) / a.length, (h / a.length) * 0.8));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = dress(P({ map: t, transparent: !d.bg, roughness: d.ring ? 0.55 : 0.4, metalness: d.metal || 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: !!d.bg }), {});
    if (d.emissive) { m.emissive = new THREE.Color(0xffffff); m.emissiveMap = t; m.emissiveIntensity = d.emissive; m.color.set(0x000000); }
    m.userData.canvas = c; m.userData.texture = t; decals.set(key, { m, c, g, t, d }); M.set(`decal:${key}`, () => m); return m;
  }
  const lib = {
    map: M, tex: T, dress, decal, decals,
    get(name, group = '') { const m = M.get(name, group); if (m) return m; console.warn('[garage] unknown material', name); M.set(name, () => dress(P({ color: 0xff00ff, roughness: 0.5 }), {})); return M.get(name, group); },
    // paint = { color, metal: 0..1, rough, matte, pearl }
    setPaint(p, group = null) {
      if (group === null) lib.paint = p; M.each('paint', (m) => { if (group !== null && m.userData.group !== group) return;
        m.color.set(p.color); m.metalness = p.metal ?? 0; m.roughness = p.rough ?? (p.metal ? 0.36 : 0.45); m.clearcoat = p.matte ? 0.15 : 1; m.clearcoatRoughness = p.matte ? 0.45 : 0.015;
        m.iridescence = p.pearl || 0; if (p.pearl) { m.iridescenceIOR = 1.6; m.iridescenceThicknessRange = [180, 420]; } m.needsUpdate = true; });
    },
    tint(name, color) { M.each(name, (m) => m.color.set(color)); },
    // 0 = solid, 1 = gone, for every material of a group
    fade(group, k) {
      for (const m of M.group(group)) { const b = m.userData.base, on = k > 0.001; m.opacity = b.opacity * (1 - k); const tr = on || b.transparent; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } }
    },
    lamps(k, group = null) { for (const n of ['ledWhite', 'ledRed', 'ledAmber', 'ledWarm']) M.each(n, (m) => { if (group !== null && m.userData.group !== group) return; m.emissiveIntensity = m.userData.k * k; }); },
  };
  return lib;
}

// X-ray look: a shell that is clear face-on and bright at grazing angles
export function ghostMaterial(color = 0x9fc4e8, k = 1) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide, blending: THREE.NormalBlending,
    uniforms: { c: { value: new THREE.Color(color) }, k: { value: k }, o: { value: 1 } },
    vertexShader: `#include <common>
      varying vec3 vN; varying vec3 vV;
      void main(){ vec3 p = position; vec3 n = normal;
        #ifdef USE_INSTANCING
          p = (instanceMatrix * vec4(p, 1.0)).xyz; n = mat3(instanceMatrix) * n;
        #endif
        vec4 mv = modelViewMatrix * vec4(p, 1.0); vN = normalize(normalMatrix * n); vV = -normalize(mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; uniform vec3 c; uniform float k; uniform float o;
      void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = (0.03 + 0.62 * pow(f, 2.6)) * k * o; gl_FragColor = vec4(c, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
