// Three-question appliance finder.
export const QUESTIONS = [
  { key: "room", label: "Which room is it for?", options: [["kitchen", "Kitchen"], ["living", "Living or bedroom"], ["laundry", "Laundry"]] },
  { key: "size", label: "How many people live at home?", options: [["1-2", "1–2"], ["3-4", "3–4"], ["5+", "5 or more"]] },
  { key: "prio", label: "What matters most?", options: [["silence", "Silence"], ["energy", "Energy saving"], ["capacity", "Capacity"]] }
];

const FALLBACK = { id: "sense-cool-680", why: "Our flagship: 680 L with twin cooling zones" };
const ok = (key, v) => QUESTIONS.find((q) => q.key === key).options.some(([val]) => val === v);

export function recommend(a = {}) {
  if (!ok("room", a.room) || !ok("size", a.size) || !ok("prio", a.prio)) return FALLBACK;
  if (a.room === "kitchen") {
    if (a.size === "5+" || a.prio === "capacity") return { id: "sense-cool-680", why: "680 L for large families and big weekly shops" };
    if (a.size === "1-2") return { id: "pure-fresh-260", why: "Compact, frost-free and 4-star efficient" };
    return { id: "sense-cool-520", why: "Four zones and an inverter, sized for 3–4 people" };
  }
  if (a.room === "laundry") {
    if (a.size === "1-2" && a.prio !== "capacity") return { id: "pro-wash-7", why: "7 kg, 5-star, with a 15-minute quick wash" };
    return { id: "sense-wash-9", why: "9 kg drum with AI fabric sensing" };
  }
  if (a.size === "1-2" && a.prio === "energy") return { id: "air-chill-1", why: "Right-sized 1 ton for compact rooms" };
  return { id: "air-chill-15", why: "21 dB whisper-quiet, 5-star inverter" };
}
