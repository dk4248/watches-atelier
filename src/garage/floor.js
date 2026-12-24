import * as THREE from 'three';

// Polished studio floor: a blurred mirror image of the car, its contact shadow, and a soft fade into the
// background so no horizon line shows.
export function createFloor(renderer, { radius = 9000, res = 1024 } = {}) {
  const rt = new THREE.WebGLRenderTarget(res, res, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 });
  const cam = new THREE.PerspectiveCamera(), blob = document.createElement('canvas'); blob.width = 512; blob.height = 256; const bt = new THREE.CanvasTexture(blob);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { tR: { value: rt.texture }, tB: { value: bt }, mR: { value: new THREE.Matrix4() }, tint: { value: new THREE.Color(0x15171a) }, fogC: { value: new THREE.Color(0x101216) }, k: { value: 0.55 }, box: { value: new THREE.Vector4(1300, 0, 3300, 1500) }, sh: { value: 0.8 }, op: { value: 1 }, R: { value: radius } },
    vertexShader: `uniform mat4 mR; varying vec4 vR; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = mR * w; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D tR; uniform sampler2D tB; varying vec4 vR; varying vec3 vW; uniform vec3 tint; uniform vec3 fogC; uniform float k; uniform vec4 box; uniform float sh; uniform float op; uniform float R;
      void main(){ vec3 V = normalize(cameraPosition - vW); float fr = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0); vec2 uv = vR.xy / vR.w; vec3 r = vec3(0.0); float w = 0.0;
        for (int i = -2; i <= 2; i++) for (int j = -1; j <= 1; j++) { float q = 1.0 / (1.0 + float(i * i + j * j)); r += textureLod(tR, uv + vec2(float(i), float(j)) * 0.0022, 1.6).rgb * q; w += q; } r /= w;
        vec2 b = (vW.xz - box.xy) / box.zw + 0.5; float s = (b.x > 0.0 && b.x < 1.0 && b.y > 0.0 && b.y < 1.0) ? texture2D(tB, vec2(b.x, 1.0 - b.y)).r : 0.0;
        float d = length(vW.xz - box.xy) / R; float fade = 1.0 - smoothstep(0.28, 1.0, d); r *= (k * (0.35 + 0.65 * fr)) * (1.0 - s * 0.35) * fade;
        gl_FragColor = vec4(r + 0.08, 1.0); // the tone mapper crushes near-black colours towards blue, so it only sees the reflection
        #include <tonemapping_fragment>
        gl_FragColor = vec4(max(gl_FragColor.rgb - 0.04, 0.0) * smoothstep(0.0, 0.02, max(r.r, max(r.g, r.b))) + mix(fogC, tint * (1.0 - s * sh), fade), fade * op);
        #include <colorspace_fragment>
      }` });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 96), mat); mesh.rotation.x = -Math.PI / 2; mesh.position.set(1300, 0, 0); mesh.renderOrder = -5;
  // contact shadow: footprint rectangle and four tyre patches [{x, y, w, l}] in vehicle coordinates
  function footprint({ x0, x1, half, tyres }) {
    const g = blob.getContext('2d'), W = blob.width, H = blob.height, pad = 420, bx = [(x0 + x1) / 2, 0, x1 - x0 + 2 * pad, 2 * half + 2 * pad]; mat.uniforms.box.value.set(...bx); const X = (x) => ((x - bx[0]) / bx[2] + 0.5) * W, Y = (y) => ((y - bx[1]) / bx[3] + 0.5) * H;
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.filter = 'blur(14px)'; g.fillStyle = 'rgba(255,255,255,.82)'; g.beginPath(); g.roundRect(X(x0 + 60), Y(-half + 50), X(x1 - 60) - X(x0 + 60), Y(half - 50) - Y(-half + 50), 26); g.fill(); g.filter = 'blur(5px)'; g.fillStyle = '#fff'; for (const t of tyres) g.fillRect(X(t[0] - 150), Y(t[1] - t[2] / 2), X(t[0] + 150) - X(t[0] - 150), Y(t[1] + t[2] / 2) - Y(t[1] - t[2] / 2)); g.filter = 'none'; bt.needsUpdate = true;
  }
  const refl = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), clip = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -1)];
  function render(scene, camera) { // mirror the camera in the floor and draw the scene into the texture
    if (!mesh.visible || mat.uniforms.k.value <= 0.01 || camera.position.y < 5) return;
    const e = new THREE.Vector3(), t = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion); camera.getWorldPosition(e); t.set(0, 0, -1).applyQuaternion(camera.quaternion).add(e); e.y = -e.y; t.y = -t.y; up.y = -up.y; cam.position.copy(e); cam.up.copy(up); cam.lookAt(t); cam.projectionMatrix.copy(camera.projectionMatrix); cam.updateMatrixWorld();
    // the mirrored view is left-right flipped: undo it when projecting
    mat.uniforms.mR.value.copy(bias).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse); void refl;
    const vis = mesh.visible, bg = scene.background, sh = renderer.shadowMap.autoUpdate, tm = renderer.toneMapping; mesh.visible = false; scene.background = null; renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.NoToneMapping; renderer.clippingPlanes = clip; const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(old); renderer.clippingPlanes = []; renderer.toneMapping = tm; renderer.shadowMap.autoUpdate = sh; scene.background = bg; mesh.visible = vis;
  }
  return { mesh, mat, render, footprint, set(o) { if (o.tint) mat.uniforms.tint.value.set(o.tint); if (o.fog) mat.uniforms.fogC.value.set(o.fog); if (o.k !== undefined) mat.uniforms.k.value = o.k; if (o.op !== undefined) { mat.uniforms.op.value = o.op; mesh.visible = o.op > 0.01; } if (o.sh !== undefined) mat.uniforms.sh.value = o.sh; }, dispose() { rt.dispose(); bt.dispose(); mat.dispose(); mesh.geometry.dispose(); } };
}
