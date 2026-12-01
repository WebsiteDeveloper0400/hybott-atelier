// Demo catalogue for HYBOTT SENSE Atelier. Prices in INR.
const img = (type, finish) => `/products/${type}-${finish}.svg`;
const FIN = { black: "Obsidian", white: "Porcelain", steel: "Brushed Steel" };

function make(p) {
  const order = p.finishOrder || ["steel", "black", "white"];
  return {
    rating: 4.5, reviews: 0, smart: false, ...p,
    finishes: order.map((k) => ({ key: k, label: FIN[k], image: img(p.type, k) }))
  };
}

export const CATEGORIES = [
  { slug: "refrigerators", name: "Refrigerators", image: img("fridge-double", "steel"), tint: "#DCE5DC" },
  { slug: "washing-machines", name: "Washing machines", image: img("washer-front", "white"), tint: "#ECE6DA" },
  { slug: "air-conditioners", name: "Air conditioners", image: img("ac", "white"), tint: "#E3E7EC" },
  { slug: "kitchen", name: "Kitchen & coffee", image: img("coffee", "black"), tint: "#EADFD2" },
  { slug: "air-water", name: "Air & water", image: img("purifier", "white"), tint: "#DCE5DC" },
  { slug: "cleaning", name: "Cleaning", image: img("robot", "black"), tint: "#ECE6DA" }
];

export const PRODUCTS = [
  make({ id: "sense-cool-680", name: "SENSE Cool 680", type: "fridge-double", category: "refrigerators", price: 84990, rating: 4.8, reviews: 412, smart: true,
    tagline: "Side-by-side, 680 litres, twin cooling zones.", dims: { w: 91.2, h: 178, d: 71.6 },
    text: "Twin evaporators keep the freezer dry and the fridge humid. The app learns when the doors open most and moves cold ahead of time.",
    specs: { Capacity: "680 L", Type: "Side-by-side", Compressor: "Digital inverter", "Energy rating": "3 star", "Size (W×H×D)": "91.2 × 178 × 71.6 cm" } }),
  make({ id: "sense-cool-520", name: "SENSE Cool 520", type: "fridge-double", category: "refrigerators", price: 54990, rating: 4.6, reviews: 268, smart: true,
    tagline: "Four zones, inverter, made for Indian kitchens.", dims: { w: 83.6, h: 179, d: 70 }, finishOrder: ["black", "steel", "white"],
    text: "Four independent zones, each with its own climate, and a stabiliser-free design that rides out voltage swings.",
    specs: { Capacity: "520 L", Type: "4-door", Compressor: "Inverter", "Energy rating": "3 star", "Size (W×H×D)": "83.6 × 179 × 70 cm" } }),
  make({ id: "pure-fresh-260", name: "PURE Fresh 260", type: "fridge-single", category: "refrigerators", price: 27490, rating: 4.4, reviews: 920,
    tagline: "Compact frost-free, 4-star efficiency.", dims: { w: 55.5, h: 160, d: 66 }, finishOrder: ["white", "black", "steel"],
    text: "A double-door that keeps food cold for 24 hours during power cuts, with a convertible freezer.",
    specs: { Capacity: "260 L", Type: "Double door", Compressor: "Inverter", "Energy rating": "4 star", "Size (W×H×D)": "55.5 × 160 × 66 cm" } }),
  make({ id: "sense-wash-9", name: "SENSE Wash 9", type: "washer-front", category: "washing-machines", price: 42990, rating: 4.7, reviews: 331, smart: true,
    tagline: "9 kg front load with fabric sensing.", finishOrder: ["white", "black", "steel"],
    text: "Load sensors weigh every wash and choose water, detergent and spin speed. A steam cycle removes allergens.",
    specs: { Capacity: "9 kg", Type: "Front load", Motor: "Direct-drive inverter", "Max spin": "1400 rpm", "Energy rating": "5 star" } }),
  make({ id: "pro-wash-7", name: "PRO Wash 7", type: "washer-front", category: "washing-machines", price: 29990, rating: 4.5, reviews: 510, finishOrder: ["white", "steel", "black"],
    tagline: "7 kg, 5-star, a 15-minute quick wash.",
    text: "An inverter front loader with an in-built heater for hygienic washes and a quick cycle for busy mornings.",
    specs: { Capacity: "7 kg", Type: "Front load", Motor: "Inverter", "Max spin": "1200 rpm", "Energy rating": "5 star" } }),
  make({ id: "air-chill-15", name: "AIR Chill 1.5T", type: "ac", category: "air-conditioners", price: 41990, rating: 4.7, reviews: 778, smart: true, finishOrder: ["white", "black", "steel"],
    tagline: "Whisper-quiet 21 dB, 5-star inverter.",
    text: "Cools at 52°C outside, runs at 21 dB inside, and turns itself down when the room is empty.",
    specs: { Capacity: "1.5 ton", Type: "Split inverter", Noise: "21 dB", "Energy rating": "5 star", Refrigerant: "R32" } }),
  make({ id: "air-chill-1", name: "AIR Chill 1T", type: "ac", category: "air-conditioners", price: 32990, rating: 4.5, reviews: 402, finishOrder: ["white", "black", "steel"],
    tagline: "Right-sized cooling for compact rooms.",
    text: "Convertible 4-in-1 cooling with an anti-bacterial filter, sized for bedrooms and studies.",
    specs: { Capacity: "1 ton", Type: "Split inverter", Noise: "26 dB", "Energy rating": "3 star", Refrigerant: "R32" } }),
  make({ id: "chef-brew-x", name: "CHEF Brew X", type: "coffee", category: "kitchen", price: 24990, rating: 4.8, reviews: 211, smart: true, finishOrder: ["black", "steel", "white"],
    tagline: "Bean-to-cup espresso with a built-in grinder.",
    text: "A conical burr grinder, 15-bar pump and steam wand for café-style coffee at home.",
    specs: { Pressure: "15 bar", Grinder: "Conical burr", "Water tank": "1.8 L", Power: "1450 W" } }),
  make({ id: "chef-wave-32", name: "CHEF Wave 32", type: "microwave", category: "kitchen", price: 15990, rating: 4.6, reviews: 389,
    tagline: "32 L convection with 250 Indian auto-menus.",
    text: "Grill, bake, reheat and air-fry in one oven, with recipes written for Indian kitchens.",
    specs: { Capacity: "32 L", Type: "Convection", Power: "900 W", "Auto menus": "250" } }),
  make({ id: "chef-hood-90", name: "CHEF Hood 90", type: "chimney", category: "kitchen", price: 18990, rating: 4.4, reviews: 302, finishOrder: ["black", "steel", "white"],
    tagline: "Filterless auto-clean chimney, 1350 m³/hr.",
    text: "Strong enough for tadka smoke, quiet enough for conversation, with gesture control.",
    specs: { Width: "90 cm", Suction: "1350 m³/hr", Type: "Wall mount", Noise: "58 dB" } }),
  make({ id: "air-clean-600", name: "AIR Clean 600", type: "purifier", category: "air-water", price: 16990, rating: 4.6, reviews: 644, smart: true, finishOrder: ["white", "black", "steel"],
    tagline: "HEPA H13 for rooms up to 600 sq ft.",
    text: "A live PM2.5 ring shows the air quality; auto mode reacts in seconds and sleep mode dims at night.",
    specs: { Coverage: "600 sq ft", Filter: "HEPA H13 + carbon", CADR: "420 m³/hr", Noise: "24 dB" } }),
  make({ id: "pure-aqua-ro", name: "PURE Aqua RO+UV", type: "water-purifier", category: "air-water", price: 17490, rating: 4.5, reviews: 990, finishOrder: ["black", "white", "steel"],
    tagline: "8-stage purification with mineral boost.",
    text: "RO, UV and UF stages with a copper and mineral cartridge and 8 litres of storage.",
    specs: { Storage: "8 L", Stages: "8", Rate: "15 L/hr", "TDS range": "Up to 2000 ppm" } }),
  make({ id: "sense-bot-x1", name: "SENSE Bot X1", type: "robot", category: "cleaning", price: 32990, rating: 4.7, reviews: 356, smart: true, finishOrder: ["black", "white", "steel"],
    tagline: "LiDAR robot vacuum and mop.",
    text: "Maps the home in one run, avoids cables and socks, and empties itself into the dock.",
    specs: { Suction: "5000 Pa", Battery: "5200 mAh", Runtime: "180 min", Navigation: "LiDAR" } })
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id) || null;

export function filterProducts(list, { category = "all", q = "" } = {}) {
  const known = CATEGORIES.some((c) => c.slug === category);
  const needle = String(q).trim().toLowerCase();
  return list.filter((p) => (!known || p.category === category) && (!needle || `${p.name} ${p.tagline}`.toLowerCase().includes(needle)));
}

const SORTS = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating
};
export const SORT_OPTIONS = [["featured", "Featured"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"], ["rating", "Top rated"]];
export const sortProducts = (list, sort) => (SORTS[sort] ? [...list].sort(SORTS[sort]) : [...list]);

export const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
