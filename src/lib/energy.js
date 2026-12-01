// Yearly savings of a SENSE appliance versus a typical 10-year-old model. Estimates for demo only.
export const APPLIANCES = {
  ac: { label: "Air conditioner", unit: "Hours a day", max: 24, def: 8, oldKw: 1.8, newKw: 1.05, perYear: 365 },
  fridge: { label: "Refrigerator", unit: "Hours a day", max: 24, def: 24, oldKw: 0.075, newKw: 0.04, perYear: 365 },
  washer: { label: "Washing machine", unit: "Washes a week", max: 14, def: 5, oldKw: 1.2, newKw: 0.55, perYear: 52 }
};

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function yearlySavings(key, usage, tariff) {
  const a = APPLIANCES[key];
  if (!a) return { units: 0, rupees: 0 };
  const u = Math.min(num(usage), a.max);
  const raw = (a.oldKw - a.newKw) * u * a.perYear;
  return { units: Math.round(raw), rupees: Math.round(raw * num(tariff)) };
}
