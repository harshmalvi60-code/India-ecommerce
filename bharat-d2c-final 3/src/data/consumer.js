/* ═══════════════════════════════════════════════════════════════
   CONSUMER DATA — Tier / age / income / behavior / channel mix.
   Sources: RedSeer, KPMG India Consumer Report, Bain.
   ═══════════════════════════════════════════════════════════════ */

export const TIER_DATA = [
  { name: "Tier 1", value: 42, colour: "#B8321A" },
  { name: "Tier 2", value: 35, colour: "#DC5A1F" },
  { name: "Tier 3+",value: 23, colour: "#F4A569" },
];

export const AGE_DATA = [
  { group:"18–24", share:22, aov: 820 },
  { group:"25–34", share:38, aov: 1640 },
  { group:"35–44", share:25, aov: 2180 },
  { group:"45–54", share:10, aov: 1920 },
  { group:"55+",   share: 5, aov: 1480 },
];

export const INCOME_DATA = [
  { band:"< ₹5L",     share:15, tier1:5,  tier2:6,  tier3:4  },
  { band:"₹5–10L",    share:28, tier1:11, tier2:10, tier3:7  },
  { band:"₹10–20L",   share:32, tier1:17, tier2:10, tier3:5  },
  { band:"₹20–40L",   share:18, tier1:11, tier2:5,  tier3:2  },
  { band:"₹40L+",     share: 7, tier1:5,  tier2:1.5,tier3:0.5},
];

export const BEHAVIOR_RADAR = [
  { dim: "Price-sensitive",    t1: 55, t2: 78, t3: 88 },
  { dim: "Brand-conscious",    t1: 82, t2: 68, t3: 54 },
  { dim: "Trial-willing",      t1: 74, t2: 62, t3: 48 },
  { dim: "Social-influenced",  t1: 86, t2: 84, t3: 72 },
  { dim: "Repeat-loyalty",     t1: 62, t2: 72, t3: 80 },
  { dim: "COD preference",     t1: 12, t2: 38, t3: 64 },
];

export const CHANNEL_MIX = [
  { channel:"Own D2C Site",  share:22, growth:28 },
  { channel:"Marketplaces",  share:48, growth:18 },
  { channel:"Quick-commerce",share:14, growth:72 },
  { channel:"Social / Live", share: 8, growth:46 },
  { channel:"Offline / OMNI",share: 8, growth:22 },
];
