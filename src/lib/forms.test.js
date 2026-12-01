// UNIT — private demo booking form
import { describe, it, expect } from "vitest";
import { validateDemo } from "./forms.js";

const NOW = new Date("2026-12-01T10:00:00+05:30");
const ok = { name: "Asha Rao", phone: "9876543210", email: "asha@mail.com", city: "Mumbai", date: "2026-12-05", interest: "refrigerators", consent: true };

describe("validateDemo", () => {
  it("accepts a complete booking", () => {
    expect(validateDemo(ok, NOW)).toEqual({});
  });
  it("flags every missing field", () => {
    expect(Object.keys(validateDemo({}, NOW)).sort()).toEqual(["city", "consent", "date", "email", "interest", "name", "phone"]);
  });
  it("needs a valid Indian mobile number", () => {
    expect(validateDemo({ ...ok, phone: "12345" }, NOW)).toHaveProperty("phone");
    expect(validateDemo({ ...ok, phone: "+91 98765 43210" }, NOW)).toEqual({});
  });
  it("date must be from tomorrow up to 60 days ahead", () => {
    expect(validateDemo({ ...ok, date: "2026-12-01" }, NOW)).toHaveProperty("date");
    expect(validateDemo({ ...ok, date: "2026-11-20" }, NOW)).toHaveProperty("date");
    expect(validateDemo({ ...ok, date: "2026-12-02" }, NOW)).toEqual({});
    expect(validateDemo({ ...ok, date: "2027-03-01" }, NOW)).toHaveProperty("date");
    expect(validateDemo({ ...ok, date: "not-a-date" }, NOW)).toHaveProperty("date");
  });
  it("name can't be only spaces or over 80 characters", () => {
    expect(validateDemo({ ...ok, name: "   " }, NOW)).toHaveProperty("name");
    expect(validateDemo({ ...ok, name: "a".repeat(81) }, NOW)).toHaveProperty("name");
  });
});
