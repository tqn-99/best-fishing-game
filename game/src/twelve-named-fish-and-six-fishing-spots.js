// MOONTOW content: twelve named fish, six named spots, bait and gear.
// Every fish has a price the log shows, a fight the line feels, and a
// silhouette in the catch log until the day it is landed.
const FISH_SPECIES = [
  { name: "Sardine Sprat",   kg: 0.2, coins: 2,   fight: 0.10, color: "#b9d6e2", spot: 0 },
  { name: "Harbor Mackerel", kg: 0.8, coins: 5,   fight: 0.20, color: "#5fa8c9", spot: 0 },
  { name: "Copper Bream",    kg: 1.4, coins: 9,   fight: 0.30, color: "#d98a4b", spot: 1 },
  { name: "Lantern Eel",     kg: 2.1, coins: 16,  fight: 0.42, color: "#7ee0c3", spot: 1 },
  { name: "Striped Bass",    kg: 3.6, coins: 24,  fight: 0.52, color: "#8fb7d9", spot: 2 },
  { name: "Moon Jelly Koi",  kg: 2.8, coins: 38,  fight: 0.48, color: "#f2b8d8", spot: 2 },
  { name: "Ironjaw Pike",    kg: 5.2, coins: 45,  fight: 0.66, color: "#6f9e6a", spot: 3 },
  { name: "Ember Snapper",   kg: 4.4, coins: 58,  fight: 0.62, color: "#e2603f", spot: 3 },
  { name: "Glassfin Tuna",   kg: 9.8, coins: 90,  fight: 0.78, color: "#4b7fd9", spot: 4 },
  { name: "Storm Marlin",    kg: 14.5, coins: 140, fight: 0.88, color: "#31549e", spot: 4 },
  { name: "Old Bell Carp",   kg: 11.0, coins: 175, fight: 0.82, color: "#c9a227", spot: 5 },
  { name: "THE MOONTOW",     kg: 42.0, coins: 500, fight: 1.00, color: "#e8e4ff", spot: 5 },
];
const FISHING_SPOTS = [
  { name: "1 · Sardine Dock",     depth: "2 m",  tide: "calm" },
  { name: "2 · Lantern Pier",     depth: "6 m",  tide: "dusk bite" },
  { name: "3 · Koi Shallows",     depth: "4 m",  tide: "moonrise" },
  { name: "4 · Ironjaw Reeds",    depth: "8 m",  tide: "cross-current" },
  { name: "5 · Glassfin Drop",    depth: "30 m", tide: "storm edge" },
  { name: "6 · Bell Buoy Deep",   depth: "55 m", tide: "MOONTOW water" },
];
const BAITS = [
  { name: "Bread Crumb", cost: 0,  lure: 0.0 },
  { name: "Glow Shrimp", cost: 6,  lure: 0.18 },
  { name: "Silver Spoon", cost: 14, lure: 0.34 },
  { name: "Moon Moth",    cost: 30, lure: 0.55 },
];
const GEAR_UPGRADES = [
  { name: "Cedar Rod",      cost: 0,   reel: 1.0 },
  { name: "Brass Reel",     cost: 60,  reel: 1.35 },
  { name: "Bell-Line Rod",  cost: 150, reel: 1.8 },
  { name: "Moontow Winch",  cost: 320, reel: 2.6 },
];
const DAY_TARGET_COINS = 400;
const GHOST_RECORD_COINS = 612;
