import * as THREE from 'three';
import { createRotaryFx } from './rotary-fx.js';

// What happens inside the cylinders: fresh charge (blue) drawn in, squeezed (violet), the flash of
// combustion, and spent gas pushed out (smoke orange). Colour and brightness follow the crank angle.
export function createEngineFx(kin, spec, parent) {
  if (kin.m.rotary) return createRotaryFx(kin, spec, parent);
  const { m, cyl } = kin, n = cyl.length, geo = new THREE.CylinderGeometry(1, 1, 1, 40, 1, false); geo.rotateX(Math.PI / 2); geo.translate(0, 0, 0.5);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { o: { value: 1 } },
    vertexShader: `attribute vec4 gas; varying vec4 vG; varying vec3 vN; varying vec3 vV; varying float vH; void main(){ vG = gas; vec4 p = instanceMatrix * vec4(position, 1.0); vH = position.z; vec4 mv = modelViewMatrix * p; vN = normalize(normalMatrix * mat3(instanceMatrix) * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec4 vG; varying vec3 vN; varying vec3 vV; varying float vH; uniform float o; void main(){ float f = 0.45 + 0.55 * abs(dot(normalize(vN), normalize(vV))); float hot = max(0.0, vG.a - 1.0); float a = clamp(vG.a, 0.0, 1.0) * f * o; gl_FragColor = vec4(vG.rgb * (a + hot * 1.6 * o), a * (1.0 - min(hot, 0.8)));
        #include <colorspace_fragment>

    }` });
  const im = new THREE.InstancedMesh(geo, mat, n), gas = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); geo.setAttribute('gas', gas); im.frustumCulled = false; im.renderOrder = 8; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); parent.add(im);
  // spark plugs flash
  const sg = new THREE.SphereGeometry(1, 12, 10), sm = new THREE.MeshBasicMaterial({ color: 0xdce8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); sm.toneMapped = false; const sp = new THREE.InstancedMesh(sg, sm, n); sp.frustumCulled = false; sp.renderOrder = 9; parent.add(sp);
  const M = new THREE.Matrix4(), R = spec.bore / 2 - 0.8, top = spec.deck + (spec.chamber ?? 9), C = new THREE.Color();
  const COL = { intake: [0.16, 0.45, 0.95], comp: [0.45, 0.3, 0.95], burn: [1.0, 0.62, 0.2], exh: [0.75, 0.36, 0.16] };
  let on = true;
  function update(s) {
    im.visible = sp.visible = on; if (!on) return;
    for (let k = 0; k < n; k++) {
      const c = cyl[k], q = m.slider(c, s.crank), h = Math.max(0.5, top - q.crown), [y, z] = m.toYZ(c.side, 0, q.crown), [by, bz] = m.toYZ(c.side, 0, 1);
      M.set(R, 0, 0, c.x, 0, bz * R, by * h, y, 0, -by * R, bz * h, z + spec.crankZ, 0, 0, 0, 1); im.setMatrixAt(k, M);
      const st = m.stroke(c, s.crank), a = st.a, load = 0.35 + 0.65 * s.load; let col, al;
      if (a < 180) { const f = Math.exp(-a / 42) * Math.min(1, (a + 6) / 10); col = COL.burn; C.setRGB(...COL.burn).lerp(new THREE.Color(1, 0.95, 0.8), Math.min(1, f * 1.1)); al = 0.2 + f * 2.1 * load; gas.setXYZW(k, C.r, C.g, C.b, al); } else { if (a < 360) { col = COL.exh; al = 0.3 * (1 - (a - 180) / 260); } else if (a < 540) { col = COL.intake; al = 0.34 * Math.min(1, (a - 360) / 60); } else { const t = (a - 540) / 180; col = [0, 1, 2].map((i) => COL.intake[i] * (1 - t) + COL.comp[i] * t); al = 0.34 + 0.4 * t * t; } gas.setXYZW(k, col[0], col[1], col[2], al); }
      const d = a > 700 ? 720 - a : a < 14 ? a * 1.4 : 99, f = d < 20 ? 1 - d / 20 : 0, [sy, sz] = m.toYZ(c.side, 0, spec.deck + 11), r = 0.01 + 7.5 * f * f; M.makeScale(r, r, r).setPosition(c.x, sy, sz + spec.crankZ); sp.setMatrixAt(k, M);
    }
    im.instanceMatrix.needsUpdate = true; gas.needsUpdate = true; sp.instanceMatrix.needsUpdate = true;
  }
  return { update, set(v, o = 1) { on = !!v && o > 0.01; mat.uniforms.o.value = o; }, dispose() { geo.dispose(); mat.dispose(); sg.dispose(); sm.dispose(); im.dispose(); sp.dispose(); } };
}
