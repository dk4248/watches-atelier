import * as THREE from 'three';

// The gas in a Wankel engine: six working chambers whose outlines are the housing wall and the rotor flank at
// this very moment. Colours follow the four phases; 1080 degrees of shaft make one full cycle of a chamber.
export function createRotaryFx(kin, spec, parent) {
  const { m } = kin, N = 26, H = spec.rotary.b / 2 - 0.35, C = m.rotors.flatMap((r) => [0, 1, 2].map((j) => ({ r, j }))), V = (N + 1) * 8, pos = new Float32Array(C.length * V * 3), gas = new Float32Array(C.length * V * 4), nor = new Float32Array(C.length * V * 3), idx = [];
  // per station eight points: front W F, rear W F (end faces), then W front/rear and F front/rear (walls)
  C.forEach((c, k) => { for (let i = 0; i < N; i++) { const a = k * V + i * 8, b = a + 8, q = (p, r, s, t) => idx.push(p, r, s, p, s, t); q(a, a + 1, b + 1, b); q(a + 2, b + 2, b + 3, a + 3); q(a + 4, b + 4, b + 5, a + 5); q(a + 6, a + 7, b + 7, b + 6); } });
  const geo = new THREE.BufferGeometry(), P = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage), G = new THREE.BufferAttribute(gas, 4).setUsage(THREE.DynamicDrawUsage), Q = new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage); geo.setAttribute('position', P); geo.setAttribute('gas', G); geo.setAttribute('normal', Q); geo.setIndex(idx);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { o: { value: 1 } },
    vertexShader: 'attribute vec4 gas; varying vec4 vG; varying vec3 vN; varying vec3 vV; void main(){ vG = gas; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `varying vec4 vG; varying vec3 vN; varying vec3 vV; uniform float o; void main(){ float f = 0.35 + 0.65 * abs(dot(normalize(vN), normalize(vV))); float hot = max(0.0, vG.a - 1.0); float a = clamp(vG.a, 0.0, 1.0) * f * o; gl_FragColor = vec4(vG.rgb * (a + hot * 1.4 * o), a * (1.0 - min(hot, 0.8)));
        #include <colorspace_fragment>
    }` });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 8; parent.add(mesh);
  const sg = new THREE.SphereGeometry(1, 12, 10), sm = new THREE.MeshBasicMaterial({ color: 0xdce8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); sm.toneMapped = false; const plugs = m.rotors.flatMap((r) => spec.plugs.map((p) => ({ r, p, at: m.wall(Math.PI + p.t * (Math.PI / 180), spec.rotary.a + 1.5) }))), sp = new THREE.InstancedMesh(sg, sm, plugs.length); sp.frustumCulled = false; sp.renderOrder = 9; parent.add(sp);
  const INTAKE = [0.16, 0.45, 0.95], COMP = [0.45, 0.3, 0.95], BURN = [1, 0.62, 0.2], HOT = [1, 0.95, 0.8], EXH = [0.75, 0.36, 0.16], M = new THREE.Matrix4(), col = [0, 0, 0]; let on = true;
  function update(s) {
    mesh.visible = sp.visible = on; if (!on) return; const load = 0.35 + 0.65 * s.load, zc = spec.crankZ;
    C.forEach(({ r, j }, k) => {
      const d = m.cycle(r, s.crank, j), a = (d * 2) / 3, { W, F } = m.chamber(r, s.crank, j, N, 0.3); let al, lit = 0;
      if (a < 180) { const f = Math.exp(-a / 42) * Math.min(1, (a + 6) / 10), h = Math.min(1, f * 1.1); for (let i = 0; i < 3; i++) col[i] = BURN[i] + (HOT[i] - BURN[i]) * h; al = 0.24 + f * 1.9 * load; lit = 1 - Math.min(1, a / 60); } else if (a < 360) { col.splice(0, 3, ...EXH); al = 0.42 * (1 - (a - 180) / 300); } else if (a < 540) { col.splice(0, 3, ...INTAKE); al = 0.36 * Math.min(1, (a - 360) / 60) + 0.04; } else { const t = (a - 540) / 180; for (let i = 0; i < 3; i++) col[i] = INTAKE[i] * (1 - t) + COMP[i] * t; al = 0.4 + 0.4 * t * t; }
      for (let i = 0; i <= N; i++) {
        const w = W[i], f = F[i], b = (k * V + i * 8) * 3, x0 = r.x - H, x1 = r.x + H, wn = m.normal(Math.atan2(w[1], w[0])), l = Math.hypot(f[0], f[1]) || 1, S = [[x0, w, -1, 0, 0], [x0, f, -1, 0, 0], [x1, w, 1, 0, 0], [x1, f, 1, 0, 0], [x0, w, 0, wn[0], wn[1]], [x1, w, 0, wn[0], wn[1]], [x0, f, 0, f[0] / l, f[1] / l], [x1, f, 0, f[0] / l, f[1] / l]], u = (i / N) * 2 - 1, g = al * (1 - lit * 0.35 * Math.abs(u)); // the flame starts in the middle, at the plugs
        for (let q = 0; q < 8; q++) { const z = b + q * 3, n = S[q]; pos[z] = n[0]; pos[z + 1] = n[1][0]; pos[z + 2] = n[1][1] + zc; nor[z] = n[2]; nor[z + 1] = n[3]; nor[z + 2] = n[4]; const y = (b / 3 + q) * 4; gas[y] = col[0]; gas[y + 1] = col[1]; gas[y + 2] = col[2]; gas[y + 3] = g; }
      }
    });
    P.needsUpdate = G.needsUpdate = Q.needsUpdate = true;
    plugs.forEach((q, k) => { const d = (((s.crank + q.r.phase + q.p.adv) % 360) + 360) % 360, a = d > 340 ? 360 - d : d < 20 ? d * 1.4 : 99, f = a < 20 ? 1 - a / 20 : 0, z = 0.01 + 8 * f * f; M.makeScale(z, z, z).setPosition(q.r.x, q.at[0], q.at[1] + zc); sp.setMatrixAt(k, M); }); sp.instanceMatrix.needsUpdate = true;
  }
  return { update, set(v, o = 1) { on = !!v && o > 0.01; mat.uniforms.o.value = o; }, dispose() { geo.dispose(); mat.dispose(); sg.dispose(); sm.dispose(); sp.dispose(); mesh.removeFromParent(); sp.removeFromParent(); } };
}
