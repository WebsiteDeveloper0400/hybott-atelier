// Refrigerator space checker. All values in centimetres.
// Airflow clearance: 2 cm each side, 5 cm above, 5 cm behind.
export const CLEARANCE = { w: 4, h: 5, d: 5 };
const valid = (v) => Number.isFinite(Number(v)) && Number(v) > 0 && Number(v) <= 400;

export function checkFit(dims, space = {}) {
  if (![space.w, space.h, space.d].every(valid)) return { fits: false, reason: "invalid" };
  const s = { w: Number(space.w), h: Number(space.h), d: Number(space.d) };
  const eps = 1e-9;
  if (dims.w + CLEARANCE.w > s.w + eps) return { fits: false, reason: "too-wide" };
  if (dims.h + CLEARANCE.h > s.h + eps) return { fits: false, reason: "too-tall" };
  if (dims.d + CLEARANCE.d > s.d + eps) return { fits: false, reason: "too-deep" };
  return { fits: true, reason: null };
}

export const REASON_TEXT = { "too-wide": "Too wide", "too-tall": "Too tall", "too-deep": "Too deep", invalid: "Check sizes" };
