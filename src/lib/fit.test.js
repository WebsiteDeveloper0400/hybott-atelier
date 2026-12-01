// UNIT — "Will it fit?" checker
import { describe, it, expect } from "vitest";
import { checkFit, CLEARANCE } from "./fit.js";

const cool680 = { w: 91.2, h: 178, d: 71.6 };
const cool520 = { w: 83.6, h: 179, d: 70 };

describe("checkFit", () => {
  it("fits when the space has room plus airflow gaps", () => {
    expect(checkFit(cool520, { w: 90, h: 185, d: 75 })).toEqual({ fits: true, reason: null });
  });
  it("adds side, top and back clearance", () => {
    expect(CLEARANCE).toEqual({ w: 4, h: 5, d: 5 });
    // exactly product + clearance still fits
    expect(checkFit(cool520, { w: 87.6, h: 184, d: 75 }).fits).toBe(true);
  });
  it("reports which dimension fails, width first", () => {
    expect(checkFit(cool680, { w: 90, h: 185, d: 75 })).toEqual({ fits: false, reason: "too-wide" });
    expect(checkFit(cool520, { w: 120, h: 180, d: 75 })).toEqual({ fits: false, reason: "too-tall" });
    expect(checkFit(cool520, { w: 120, h: 200, d: 70 })).toEqual({ fits: false, reason: "too-deep" });
  });
  it("rejects empty, zero, negative or absurd measurements", () => {
    for (const bad of [{}, { w: 0, h: 185, d: 75 }, { w: -1, h: 185, d: 75 }, { w: "x", h: 1, d: 1 }, { w: 5000, h: 185, d: 75 }]) {
      expect(checkFit(cool520, bad)).toEqual({ fits: false, reason: "invalid" });
    }
  });
});
