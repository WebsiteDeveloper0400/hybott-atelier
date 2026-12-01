// UNIT — energy savings calculator (written first: TDD red)
import { describe, it, expect } from "vitest";
import { APPLIANCES, yearlySavings } from "./energy.js";

describe("yearlySavings", () => {
  it("AC: 8 h/day at ₹8 saves 2,190 units and ₹17,520 a year", () => {
    expect(yearlySavings("ac", 8, 8)).toEqual({ units: 2190, rupees: 17520 });
  });
  it("washing machine counts washes per week, not hours", () => {
    // (1.2 - 0.55) kWh × 5 washes × 52 weeks = 169 units
    expect(yearlySavings("washer", 5, 10)).toEqual({ units: 169, rupees: 1690 });
  });
  it("refrigerator runs all day", () => {
    expect(yearlySavings("fridge", 24, 8).units).toBe(307);
  });
  it("clamps usage to the appliance maximum", () => {
    expect(yearlySavings("ac", 99, 8)).toEqual(yearlySavings("ac", 24, 8));
    expect(yearlySavings("washer", 50, 8)).toEqual(yearlySavings("washer", APPLIANCES.washer.max, 8));
  });
  it("zero, negative or non-numbers give zero savings instead of NaN", () => {
    expect(yearlySavings("ac", 0, 8)).toEqual({ units: 0, rupees: 0 });
    expect(yearlySavings("ac", -5, 8)).toEqual({ units: 0, rupees: 0 });
    expect(yearlySavings("ac", "abc", 8)).toEqual({ units: 0, rupees: 0 });
    expect(yearlySavings("ac", 8, "x")).toEqual({ units: 2190, rupees: 0 });
  });
  it("unknown appliance gives zero", () => {
    expect(yearlySavings("toaster", 8, 8)).toEqual({ units: 0, rupees: 0 });
  });
});
