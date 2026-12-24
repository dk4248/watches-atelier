import * as THREE from 'three';

// Decoder for the car packs written by cars/lib/pack.mjs.

export async function gunzip(bytes) {
  const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(s).arrayBuffer());
}
export function fromBase64(str) {
  if (typeof Uint8Array.fromBase64 === 'function') return Uint8Array.fromBase64(str);
  const bin = atob(str), n = bin.length, out = new Uint8Array(n);
  for (let k = 0; k < n; k++) out[k] = bin.charCodeAt(k);
  return out;
}

// → { id, parts, geos: BufferGeometry[], extra }
export async function decodePack(gz) {
  const raw = await gunzip(gz);
  const dv = new DataView(raw.buffer, raw.byteOffset);
  if (String.fromCharCode(...raw.subarray(0, 4)) !== 'CARP') throw new Error('not a car pack');
  const hl = dv.getUint32(4, true);
  const head = JSON.parse(new TextDecoder().decode(raw.subarray(8, 8 + hl)));
  const base = 8 + hl;
  const geos = head.geos.map((g) => decodeGeo(raw, base, g));
  return { id: head.id, parts: head.parts, geos, extra: head.extra };
}

function decodeGeo(raw, base, g) {
  const { nv, ni, min, s, o } = g, P = new Float32Array(nv * 3), q = s / 65535;
  let lo = base + o[0], hi = base + o[1];
  for (let c = 0; c < 3; c++) {
    let x = 0; const m = min[c];
    for (let v = 0, k = c; v < nv; v++, k += 3) { const d = raw[lo++] | (raw[hi++] << 8); x = (x + ((d >>> 1) ^ -(d & 1))) & 0xffff; P[k] = m + x * q; }
  }
  const N = new Int16Array(nv * 4), nb = base + o[2], nm = g.nm || 32767; let pu = 0, pv = 0;
  for (let v = 0, k = 0; v < nv; v++, k += 4) {
    const d = raw[nb + v] | (raw[nb + nv + v] << 8), e = raw[nb + 2 * nv + v] | (raw[nb + 3 * nv + v] << 8);
    pu = ((pu + ((d >>> 1) ^ -(d & 1))) << 16) >> 16; pv = ((pv + ((e >>> 1) ^ -(e & 1))) << 16) >> 16;
    let x = pu / nm, y = pv / nm; const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) { const t = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1); y = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1); x = t; }
    const l = 32767 / (Math.hypot(x, y, z) || 1);
    N[k] = Math.round(x * l); N[k + 1] = Math.round(y * l); N[k + 2] = Math.round(z * l);
  }
  const A = new Uint8Array(nv);
  if (o[3] >= 0) { let p = 0, r = base + o[3]; for (let v = 0; v < nv; v++) { p = (p + raw[r++]) & 255; A[v] = p; } } else A.fill(255);
  const I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let hw = 0, r0 = base + o[4], r1 = r0 + ni, r2 = r1 + ni;
  for (let k = 0; k < ni; k++) { let code = raw[r0++] | (raw[r1++] << 8); if (g.w) code |= raw[r2++] << 16; I[k] = hw - code; if (code === 0) hw++; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(N, 4, true));
  geo.setAttribute('ao', new THREE.BufferAttribute(A, 1, true));
  geo.setIndex(new THREE.BufferAttribute(I, 1));
  if (g.uv !== undefined) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(raw.slice(base + g.uv, base + g.uv + nv * 8).buffer), 2));
  geo.computeBoundingSphere(); geo.computeBoundingBox();
  return geo;
}
