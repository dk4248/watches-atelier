import * as THREE from 'three';

// The photo studio the cars stand in: a dark room with a long overhead soft box, side strips and a
// polished floor. Reflections are what make paint and metal read, so the room is rendered once into a
// high-resolution environment map.

export const STUDIOS = {
  dark: { room: [0.012, 0.05, 0.16], horizon: 0.2, floor: 0.02, top: 7.5, side: 3.4, rim: 2.6, tint: [1, 1, 1.02] },
  light: { room: [0.55, 0.85, 1.0], horizon: 1.0, floor: 0.42, top: 3.6, side: 1.9, rim: 1.4, tint: [1, 1, 1.01] },
};

export function buildEnvironment(renderer, cfg = STUDIOS.dark, size = 512) {
  const env = new THREE.Scene();
  const emis = (k, c = 0xffffff) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }); m.toneMapped = false; return m; };
  // room: gradient from floor to ceiling
  const room = new THREE.Mesh(new THREE.SphereGeometry(40, 64, 48), new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { a: { value: new THREE.Vector3(...cfg.room) }, h: { value: cfg.horizon }, f: { value: cfg.floor }, t: { value: new THREE.Vector3(...cfg.tint) } },
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 a; uniform float h; uniform float f; uniform vec3 t;
      void main(){ float y = normalize(d).y; float v = y > 0. ? mix(a.z, a.x, smoothstep(0., .75, y)) : mix(a.z * .5, f, smoothstep(0., -.12, y)); v += h * exp(-pow(abs(y - .015) * 16., 1.4)); gl_FragColor = vec4(t * v, 1.); }`,
  }));
  env.add(room);
  // soft boxes with a bright core and feathered edges, like diffused studio lights
  const soft = (k, c = 0xffffff, w = 1, d = 1) => { const f = Math.min(w, d), m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c).multiplyScalar(k) }, e: { value: new THREE.Vector2((f * 0.42) / w, (f * 0.42) / d) } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 q; uniform vec3 c; uniform vec2 e; void main(){ vec2 a = smoothstep(vec2(0.), e, q) * smoothstep(vec2(0.), e, 1. - q); float v = a.x * a.y; gl_FragColor = vec4(c * v * (0.72 + 0.28 * v), 1.); }' }); m.toneMapped = false; return m; }; void emis;
  const quad = (w, d, pos, look, k, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), soft(k * 1.12, c, w, d)); m.position.set(...pos); m.lookAt(...look); env.add(m); return m; };
  // overhead bank: three long panels with dark seams (the seams draw the lines on the bonnet)
  for (const z of [-2.35, 0, 2.35]) quad(16, 2.1, [0, 6.2, z], [0, 0, z * 0.9], cfg.top);
  quad(26, 5, [0, 4.4, 13], [0, 0.5, 0], cfg.side * 0.13, 0xdfe8ff); quad(26, 5, [0, 4.4, -13], [0, 0.5, 0], cfg.side * 0.13, 0xdfe8ff); // faint walls, so flanks never fall to black
  // long low side strips left and right, a warm one behind, a cool one ahead
  quad(17, 1.25, [0, 2.7, 9], [0, 0.6, 0], cfg.side, 0xf4f7ff); quad(17, 1.25, [0, 2.7, -9], [0, 0.6, 0], cfg.side * 0.85, 0xfff8ef);
  quad(1.0, 5.2, [-11, 2.6, 4.2], [0, 0.8, 0], cfg.rim, 0xeaf1ff); quad(1.0, 5.2, [-11, 2.6, -4.2], [0, 0.8, 0], cfg.rim, 0xeaf1ff);
  quad(1.0, 5.2, [11, 2.6, 4.6], [0, 0.8, 0], cfg.rim, 0xfff1e0); quad(1.0, 5.2, [11, 2.6, -4.6], [0, 0.8, 0], cfg.rim, 0xfff1e0);
  const rt = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const cam = new THREE.CubeCamera(0.1, 100, rt); cam.position.set(0, 0.7, 0);
  const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; cam.update(renderer, env); renderer.toneMapping = tm;
  const pm = new THREE.PMREMGenerator(renderer), out = pm.fromCubemap(rt.texture);
  pm.dispose(); rt.dispose(); env.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
  return out;
}

export function createStudio(renderer, { size = 512, mode = 'dark' } = {}) {
  const scene = new THREE.Scene();
  let env = buildEnvironment(renderer, STUDIOS[mode], size);
  scene.environment = env.texture; scene.environmentIntensity = 0.88;
  const key = new THREE.DirectionalLight(0xffffff, 1.15);
  key.position.set(-2600, 5200, 3400); key.castShadow = true; key.shadow.mapSize.set(4096, 4096);
  Object.assign(key.shadow.camera, { left: -2900, right: 2900, top: 2900, bottom: -2900, near: 500, far: 12000 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 4; key.shadow.radius = 5; key.shadow.autoUpdate = false; key.shadow.needsUpdate = true;
  scene.add(key, key.target);
  const fill = new THREE.HemisphereLight(0xffffff, 0x202226, 0.25); scene.add(fill);
  return {
    scene, key, fill,
    get env() { return env; },
    setMode(m) { env.dispose(); env = buildEnvironment(renderer, STUDIOS[m] || STUDIOS.dark, size); scene.environment = env.texture; },
  };
}
