// Home page content: shop-the-room hotspots, stories, reviews.
export const ROOMS = [
  {
    key: "living", name: "Living room", image: "/img/scene-ac-family.webp", small: "/img/scene-ac-family-600.webp", w: 1100, h: 750,
    alt: "A family relaxing on a sofa under a wall-mounted air conditioner",
    spots: [
      { id: "air-chill-15", x: 42, y: 16, text: "Drops to 21 dB and dims itself when the room empties." },
      { id: "air-clean-600", x: 84, y: 62, text: "HEPA H13 with a live PM2.5 ring and a night-time sleep mode." }
    ]
  },
  {
    key: "kitchen", name: "Kitchen", image: "/img/scene-kitchen.webp", small: "/img/scene-kitchen-600.webp", w: 1100, h: 722,
    alt: "A warm modern kitchen with an island, pendant lights and a steel refrigerator",
    spots: [
      { id: "sense-cool-680", x: 91, y: 46, text: "680 litres, twin cooling zones and an app that learns your habits." },
      { id: "chef-brew-x", x: 7, y: 52, text: "Bean-to-cup espresso with a conical grinder and 15-bar pump." },
      { id: "chef-hood-90", x: 33, y: 33, text: "Filterless chimney that clears tadka smoke at 1350 m³/hr." }
    ]
  }
];

export const STORIES = [
  { title: "Pure comfort, every season", image: "/img/hb-ac-family.webp", small: "/img/hb-ac-family-1100.webp", to: "/products?category=air-conditioners",
    alt: "Campaign: Pure Comfort, Every Season. Whisper-quiet cooling designed for moments that matter." },
  { title: "Sculpted for modern living", image: "/img/hb-kitchen-luxe.webp", small: "/img/hb-kitchen-luxe-1100.webp", to: "/products?category=refrigerators",
    alt: "Campaign: Sculpted for Modern Living. Precision cooling meets timeless kitchen architecture." }
];

export const REVIEWS = {
  score: 4.7,
  bars: [["5", 78], ["4", 15], ["3", 4], ["2", 2], ["1", 1]],
  quotes: [
    { text: "It is so quiet we check the app to see if the AC is on.", name: "Meera S.", product: "AIR Chill 1.5T" },
    { text: "The steel finish looks like part of the cabinetry. Guests ask where it is from.", name: "Rahul K.", product: "SENSE Cool 680" },
    { text: "The fit checker saved us a return. Measured once, ordered once.", name: "Ananya P.", product: "SENSE Cool 520" }
  ]
};
