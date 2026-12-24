// Zooming in takes the machine apart: how far it is open follows how close the camera is, compared with the
// distance the current view starts from. Used by the watches (ui.js) and the cars (garage/index.js).
export const OPEN_FROM = 1.12; // this much closer than the view's own framing: parts start to separate
export const OPEN_FULL = 2.3; // fully apart
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// ref = the view's own camera distance, d = the distance now → 0 (assembled) … 1 (apart)
export function openAmount(ref, d, from = OPEN_FROM, full = OPEN_FULL) {
  if (!(ref > 0) || !(d > 0)) return 0;
  return clamp01(Math.log(ref / d / from) / Math.log(full / from));
}
