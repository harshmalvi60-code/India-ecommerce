import {
  Sparkles, Shirt, UtensilsCrossed, Activity, Cpu, Home, Baby,
  PawPrint, Dumbbell, Scissors, Gem
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   CATEGORIES — 11 D2C categories with 2024/2030 size, CAGR,
   brand count, competition, opportunity score.
   ═══════════════════════════════════════════════════════════════ */

export const CATEGORIES = [
  { id: "beauty", name: "Beauty & Personal Care", short: "Beauty",
    icon: Sparkles, size2024: 24.0, size2030: 48.0, cagr: 10.8, brands: 180, share: 20,
    competition: "High", opportunity: 82,
    topPlayers: ["Mamaearth", "Sugar", "Plum", "WOW", "Minimalist", "Mcaffeine"],
    insight: "Skincare drives 32% share. Clean-beauty & Ayurveda mainstream; repeat rate 30% (highest across D2C).",
    subcategories: ["Skincare", "Haircare", "Color Cosmetics", "Fragrance", "Bath & Body"] },

  { id: "fashion", name: "Fashion & Apparel", short: "Fashion",
    icon: Shirt, size2024: 30.0, size2030: 72.0, cagr: 15.8, brands: 140, share: 25,
    competition: "High", opportunity: 74,
    topPlayers: ["Snitch", "Bewakoof", "The Souled Store", "Zouk", "Libas"],
    insight: "Trend-led fashion to 4x by 2028. Repeat 28%. Men's fast-fashion (Snitch) fastest-growing sub-segment.",
    subcategories: ["Westernwear", "Ethnic", "Activewear", "Innerwear", "Footwear"] },

  { id: "food", name: "Food & Beverage", short: "F&B",
    icon: UtensilsCrossed, size2024: 19.0, size2030: 52.0, cagr: 18.3, brands: 120, share: 16,
    competition: "Medium", opportunity: 86,
    topPlayers: ["Licious", "Country Delight", "The Whole Truth", "ID Fresh", "Epigamia"],
    insight: "Clean-label, millets, protein-forward formats surge. Quick-commerce drives 70–80% CAGR in adjacent channels.",
    subcategories: ["Healthy Snacks", "Dairy/Alt-Dairy", "Meat & Seafood", "Beverages", "Ready-to-Eat"] },

  { id: "health", name: "Health & Wellness", short: "Health",
    icon: Activity, size2024: 14.5, size2030: 38.0, cagr: 17.4, brands: 95, share: 12,
    competition: "Medium", opportunity: 88,
    topPlayers: ["HealthKart", "Kapiva", "Man Matters", "Traya", "Setu"],
    insight: "Men's sexual-wellness & hair-loss (Man Matters, Traya) fastest. Ayurveda-backed supplements premiumising.",
    subcategories: ["Supplements", "Men's Wellness", "Women's Wellness", "Ayurveda", "Fitness Nutrition"] },

  { id: "electronics", name: "Electronics & Gadgets", short: "Electronics",
    icon: Cpu, size2024: 13.0, size2030: 32.0, cagr: 16.2, brands: 60, share: 11,
    competition: "High", opportunity: 62,
    topPlayers: ["boAt", "Noise", "Fire-Boltt", "pTron", "Mivi"],
    insight: "Wearables + TWS saturating. Competition brutal, margins compressing. Repeat rate only 14%.",
    subcategories: ["TWS & Audio", "Smartwatches", "Smart Home", "Accessories", "Small Appliances"] },

  { id: "home", name: "Home & Living", short: "Home",
    icon: Home, size2024: 6.5, size2030: 16.0, cagr: 16.2, brands: 75, share: 6,
    competition: "Medium", opportunity: 80,
    topPlayers: ["Wakefit", "The Sleep Company", "Urban Ladder", "Wooden Street", "Pepperfry"],
    insight: "Sleep-tech & modular furniture premium. Bedsheets/home-fragrance emerging D2C whitespace.",
    subcategories: ["Furniture", "Mattress & Sleep", "Décor", "Bedding & Linen", "Home Fragrance"] },

  { id: "baby", name: "Baby & Kids", short: "Baby",
    icon: Baby, size2024: 2.1, size2030: 7.5, cagr: 23.6, brands: 48, share: 2,
    competition: "Medium", opportunity: 90,
    topPlayers: ["FirstCry", "Mamaearth Baby", "The Moms Co.", "Mother Sparsh", "Superbottoms"],
    insight: "Fastest-growing consumer segment. Clean-ingredient & sustainable diapers (cloth, compostable) emerging.",
    subcategories: ["Skin & Haircare", "Diapers & Wipes", "Nutrition", "Toys & Play", "Apparel"] },

  { id: "pet", name: "Pet Care", short: "Pet",
    icon: PawPrint, size2024: 1.0, size2030: 3.8, cagr: 25.2, brands: 35, share: 1,
    competition: "Low", opportunity: 94,
    topPlayers: ["Heads Up For Tails", "Supertails", "Wiggles", "Dogsee", "Drools"],
    insight: "India's fastest-growing D2C category. Premium pet food + Gen-Z pet parenting driving 25%+ growth.",
    subcategories: ["Dry Food", "Wet Food & Treats", "Grooming", "Accessories", "Healthcare"] },

  { id: "fitness", name: "Fitness & Sports", short: "Fitness",
    icon: Dumbbell, size2024: 3.6, size2030: 9.8, cagr: 18.1, brands: 42, share: 3,
    competition: "Medium", opportunity: 78,
    topPlayers: ["Cultsport", "Boldfit", "HRX", "Decathlon", "Nivia"],
    insight: "Home-gym equipment & functional apparel. Yoga props a premium sub-segment with low competition.",
    subcategories: ["Activewear", "Equipment", "Nutrition", "Accessories", "Recovery Tools"] },

  { id: "grooming", name: "Men's Grooming", short: "Grooming",
    icon: Scissors, size2024: 2.5, size2030: 6.2, cagr: 16.4, brands: 38, share: 2,
    competition: "Medium", opportunity: 84,
    topPlayers: ["Bombay Shaving Co.", "Beardo", "USTRAA", "The Man Company", "Beard Magic"],
    insight: "Moving beyond beard care into skincare, fragrance, sexual wellness. 2× growth vs women's premium skincare.",
    subcategories: ["Shaving", "Beard Care", "Men's Skincare", "Fragrance", "Hair Styling"] },

  { id: "jewelry", name: "Jewelry & Accessories", short: "Jewelry",
    icon: Gem, size2024: 4.8, size2030: 10.5, cagr: 14.0, brands: 35, share: 4,
    competition: "Medium", opportunity: 72,
    topPlayers: ["BlueStone", "CaratLane", "GIVA", "Pipa Bella", "Melorra"],
    insight: "Lightweight, everyday gold + 925 silver D2C surging. Lab-grown diamonds emerging segment.",
    subcategories: ["Fine Jewelry", "Silver", "Fashion Jewelry", "Lab-grown Diamonds", "Watches"] },
];
