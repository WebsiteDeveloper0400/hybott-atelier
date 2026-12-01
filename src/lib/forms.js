// Private demo booking form rules.
export const INTERESTS = [["refrigerators", "Refrigerators"], ["washing-machines", "Washing machines"], ["air-conditioners", "Air conditioners"], ["kitchen", "Kitchen & coffee"], ["whole-home", "Whole home"]];
export const CITIES = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad"];

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());
export const isPhone = (v) => /^[6-9]\d{9}$/.test(String(v || "").replace(/[\s-]/g, "").replace(/^\+?91(?=\d{10}$)/, ""));

const dayNumber = (y, m, d) => Math.floor(Date.UTC(y, m, d) / 86400000);

export function validateDemo(f = {}, now = new Date()) {
  const e = {};
  const name = String(f.name || "").trim();
  if (name.length < 2 || name.length > 80) e.name = "Please enter your name";
  if (!isPhone(f.phone)) e.phone = "Enter a 10-digit mobile number";
  if (!isEmail(f.email)) e.email = "Enter a valid email";
  if (!CITIES.includes(f.city)) e.city = "Choose a showroom city";
  if (!INTERESTS.some(([v]) => v === f.interest)) e.interest = "Choose what you'd like to see";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(f.date || ""));
  const today = dayNumber(now.getFullYear(), now.getMonth(), now.getDate());
  const chosen = m ? dayNumber(+m[1], +m[2] - 1, +m[3]) : NaN;
  if (!(chosen >= today + 1 && chosen <= today + 60)) e.date = "Pick a date from tomorrow up to 60 days ahead";
  if (!f.consent) e.consent = "Please agree so we can contact you";
  return e;
}
