// UNIT — appliance finder quiz
import { describe, it, expect } from "vitest";
import { QUESTIONS, recommend } from "./finder.js";
import { getProduct } from "./catalog.js";

describe("recommend", () => {
  it("has three questions with options", () => {
    expect(QUESTIONS.map((q) => q.key)).toEqual(["room", "size", "prio"]);
    QUESTIONS.forEach((q) => expect(q.options.length).toBeGreaterThanOrEqual(3));
  });
  it.each([
    [{ room: "kitchen", size: "1-2", prio: "energy" }, "pure-fresh-260"],
    [{ room: "kitchen", size: "3-4", prio: "energy" }, "sense-cool-520"],
    [{ room: "kitchen", size: "3-4", prio: "capacity" }, "sense-cool-680"],
    [{ room: "kitchen", size: "5+", prio: "silence" }, "sense-cool-680"],
    [{ room: "laundry", size: "1-2", prio: "energy" }, "pro-wash-7"],
    [{ room: "laundry", size: "5+", prio: "energy" }, "sense-wash-9"],
    [{ room: "living", size: "1-2", prio: "energy" }, "air-chill-1"],
    [{ room: "living", size: "1-2", prio: "silence" }, "air-chill-15"],
    [{ room: "living", size: "3-4", prio: "energy" }, "air-chill-15"]
  ])("%o → %s", (answers, id) => {
    expect(recommend(answers).id).toBe(id);
  });
  it("every recommendation is a real product with a reason", () => {
    const r = recommend({ room: "kitchen", size: "3-4", prio: "energy" });
    expect(getProduct(r.id)).not.toBeNull();
    expect(r.why.length).toBeGreaterThan(5);
  });
  it("incomplete or bogus answers fall back to the flagship", () => {
    expect(recommend({}).id).toBe("sense-cool-680");
    expect(recommend({ room: "garage", size: "9", prio: "x" }).id).toBe("sense-cool-680");
  });
});
