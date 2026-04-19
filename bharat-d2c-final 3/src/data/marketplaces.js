/* ═══════════════════════════════════════════════════════════════
   MARKETPLACES — 18 players + quick commerce data + D2C challenges.
   Sources: Bain, Statista, Inc42, Goldman, India Briefing, Akoi.
   ═══════════════════════════════════════════════════════════════ */

export const ECOM_MARKET = [
  { year: "2019", size: 30,  qc: 0,    actual: true },
  { year: "2020", size: 42,  qc: 0.1,  actual: true },
  { year: "2021", size: 58,  qc: 0.5,  actual: true },
  { year: "2022", size: 80,  qc: 1.4,  actual: true },
  { year: "2023", size: 100, qc: 2.8,  actual: true },
  { year: "2024", size: 125, qc: 6.5,  actual: true },
  { year: "2025", size: 155, qc: 10,   actual: false },
  { year: "2026", size: 190, qc: 15,   actual: false },
  { year: "2027", size: 230, qc: 22,   actual: false },
  { year: "2028", size: 268, qc: 30,   actual: false },
  { year: "2029", size: 295, qc: 40,   actual: false },
  { year: "2030", size: 325, qc: 52,   actual: false },
];

export const MARKETPLACE_HERO = [
  { label: "India E-Commerce", value: "$125B", sub: "2024 · ₹10.4 lakh Cr", trend: "up" },
  { label: "Projected 2030",   value: "$325B", sub: "21% CAGR · Bain-Flipkart", trend: "up" },
  { label: "Quick Commerce",   value: "$6.7B", sub: "2024 GMV · +95% YoY", trend: "up" },
  { label: "Q-Com 2030",       value: "$52B",  sub: "40% CAGR · dark-store led", trend: "up" },
];

/* Horizontal giants, verticals, conglomerates, quick commerce — all in one array,
   grouped by `type` at render-time. */
export const MARKETPLACES = [
  // ─── HORIZONTAL GIANTS ─────────────────────────────────────────
  {
    id: "flipkart", name: "Flipkart", group: "horizontal",
    parent: "Walmart Inc.", founded: 2007,
    metric1: { label: "GMV FY23", value: "$29B" },
    metric2: { label: "Share",    value: "48%" },
    strength: "Scale & Tier 2/3 penetration · Big Billion Days · Walmart logistics",
    weakness: "Heavy discount culture erodes brand pricing power",
    commission: "5–30%",
    bestFor: "Mass fashion, electronics, mid-priced D2C",
    insight: "Launched Shopsy (2021) for reseller play; Flipkart Minutes entering quick commerce (2024)."
  },
  {
    id: "amazon", name: "Amazon India", group: "horizontal",
    parent: "Amazon Inc.", founded: 2013,
    metric1: { label: "GMV FY23", value: "$19B" },
    metric2: { label: "Share",    value: "33%" },
    strength: "Prime loyalty · Premium urban buyers · World-class logistics",
    weakness: "Slower Tier 2/3 push · Persistent counterfeit complaints",
    commission: "5–30%",
    bestFor: "Premium D2C, electronics, household, international brands",
    insight: "Launched Amazon Bazaar (Apr 2024, sub-₹600 unbranded) and Amazon Now (Sept 2025, 10–15 min)."
  },
  {
    id: "meesho", name: "Meesho", group: "horizontal",
    parent: "SoftBank · Meta · Prosus", founded: 2015,
    metric1: { label: "GMV run-rate", value: "$5B+" },
    metric2: { label: "MAU",          value: "160M" },
    strength: "Zero-commission model · Tier 2/3 dominance · Unbranded scale",
    weakness: "Low AOV (~₹400) · Brand-shy audience resists premiumisation",
    commission: "0% + ads",
    bestFor: "Value D2C, Tier 2/3 volume, unbranded & long-tail",
    insight: "PAT-profitable Jul 2023. Meesho Mall now hosts 1,000+ D2C brands. AOV gap: ₹400 vs ₹1,200 (Amazon/Flipkart)."
  },

  // ─── VERTICAL LEADERS ──────────────────────────────────────────
  {
    id: "myntra", name: "Myntra", group: "vertical",
    parent: "Flipkart Group", founded: 2007,
    metric1: { label: "Fashion share", value: "50%+" },
    metric2: { label: "MAU",           value: "70M" },
    strength: "Fashion-first curation · MLive · 2026 zero-commission for new D2C",
    weakness: "30–40% return rates · Premium positioning cost",
    commission: "0% new D2C · 15–35% standard",
    bestFor: "Fashion D2C, Tier 1/2 aspirational brands",
    insight: "Jan 2026: zero-commission model for homegrown D2C launched. 98% pincode coverage."
  },
  {
    id: "nykaa", name: "Nykaa", group: "vertical",
    parent: "FSN E-Commerce (public)", founded: 2012,
    metric1: { label: "BPC share",    value: "30%+" },
    metric2: { label: "Rev FY23",     value: "₹5,142 Cr" },
    strength: "BPC authenticity · Premium positioning · Influencer-led discovery",
    weakness: "Higher commission (25–40%) · Metro-skewed",
    commission: "25–40%",
    bestFor: "Premium BPC D2C, aspirational beauty, wellness",
    insight: "67% of GMV from BPC. Launched Nysaa in GCC (Jan 2024). IPO'd Nov 2021."
  },
  {
    id: "ajio", name: "AJIO", group: "vertical",
    parent: "Reliance Retail", founded: 2016,
    metric1: { label: "Fashion MAU", value: "~30%" },
    metric2: { label: "JioMart+AJIO", value: "$5.7B" },
    strength: "Private label depth · Reliance ecosystem · Fast-fashion focus",
    weakness: "Brand pull still behind Myntra in premium tier",
    commission: "10–30%",
    bestFor: "Contemporary fashion D2C, Gen-Z labels",
    insight: "Part of Reliance's $5.7B combined online GMV (FY23). AJIO Luxe for premium."
  },
  {
    id: "firstcry", name: "FirstCry", group: "vertical",
    parent: "Brainbees (public)", founded: 2010,
    metric1: { label: "Stores",   value: "1,000+" },
    metric2: { label: "Category", value: "Kids #1" },
    strength: "Category authority · Offline+online · GlobalBees D2C arm (15+ brands)",
    weakness: "Narrow demographic window (0–10 yrs)",
    commission: "15–25%",
    bestFor: "Baby/kids D2C, toys, safety, early-learning",
    insight: "IPO'd Aug 2024. Omnichannel kid-focused retail leader."
  },

  // ─── CONGLOMERATE & VALUE ──────────────────────────────────────
  {
    id: "jiomart", name: "JioMart", group: "conglomerate",
    parent: "Reliance Retail", founded: 2020,
    metric1: { label: "Combined GMV", value: "$5.7B" },
    metric2: { label: "Kirana tie-ups", value: "1M+" },
    strength: "Reliance kirana network · Tier 2/3 depth · WhatsApp Commerce",
    weakness: "Fragmented UX · Brand trust lag vs Amazon",
    commission: "5–20%",
    bestFor: "FMCG, staples, regional & value brands",
    insight: "Integrates Jio ecosystem. Combined with AJIO forms Reliance's #3 e-com position."
  },
  {
    id: "bigbasket", name: "BigBasket", group: "conglomerate",
    parent: "Tata Digital", founded: 2011,
    metric1: { label: "Category", value: "Grocery #1" },
    metric2: { label: "BB Now share", value: "7%" },
    strength: "Scheduled + instant (BB Now) · Tata ecosystem · Strong private labels",
    weakness: "Pressure from Blinkit/Zepto on the quick side",
    commission: "10–25%",
    bestFor: "Grocery, organic, private label partnerships",
    insight: "Acquired by Tata (Jun 2021, ~$1.8B). Operates both scheduled and quick delivery."
  },
  {
    id: "tatacliq", name: "Tata CLiQ", group: "conglomerate",
    parent: "Tata Digital", founded: 2016,
    metric1: { label: "Positioning", value: "Premium" },
    metric2: { label: "CLiQ Luxury", value: "Super-prem" },
    strength: "Luxury arm (CLiQ Luxury) · Tata brand trust · Curated catalogue",
    weakness: "Low scale vs Myntra/Amazon in mainstream",
    commission: "15–30%",
    bestFor: "Premium lifestyle, luxury D2C launches",
    insight: "Gateway into Tata Neu super-app. Sole Indian platform with authorised luxury brands."
  },
  {
    id: "snapdeal", name: "Snapdeal", group: "value",
    parent: "Independent", founded: 2010,
    metric1: { label: "Sellers", value: "500k+" },
    metric2: { label: "GMV est.", value: "<$500M" },
    strength: "Tier 3/4 unbranded · 500k+ sellers · Deep low-cost focus",
    weakness: "Distant #4/5 player · Capital constrained",
    commission: "5–15%",
    bestFor: "Budget goods, unbranded D2C, long tail",
    insight: "Pivoted to 'Snapdeal 2.0' after failed Flipkart merger (2017). Value-only positioning."
  },

  // ─── QUICK COMMERCE ────────────────────────────────────────────
  {
    id: "blinkit", name: "Blinkit", group: "quick",
    parent: "Eternal (ex-Zomato)", founded: 2013,
    metric1: { label: "Share",        value: "45%" },
    metric2: { label: "Q4 FY25 GOV",  value: "₹9,421 Cr" },
    strength: "Market leader · 2,000 dark-store target by Dec '25 · iPhone-on-demand",
    weakness: "Dark-store capex drag on EBITDA",
    commission: "12–25% + ads",
    bestFor: "Impulse D2C (snacks, BPC, tools), gifting, premium convenience",
    insight: "GOV +134% YoY. Valued $10.5–13B (Goldman, 2025). AOV ₹625 — highest in category."
  },
  {
    id: "instamart", name: "Swiggy Instamart", group: "quick",
    parent: "Swiggy Ltd (public)", founded: 2020,
    metric1: { label: "Share",       value: "27%" },
    metric2: { label: "Dark stores", value: "1,100+" },
    strength: "Swiggy user base · 124 cities · Delivery time 17→13 min FY25",
    weakness: "Profitability pressure · Margin drag from category expansion",
    commission: "15–25% + ads",
    bestFor: "Late-night food, QSR-adjacent D2C, packaged brands",
    insight: "GOV +101% YoY Q4 FY25. Added 316 dark stores in one quarter."
  },
  {
    id: "zepto", name: "Zepto", group: "quick",
    parent: "Independent (SoftBank, Nexus)", founded: 2021,
    metric1: { label: "Share",       value: "21%" },
    metric2: { label: "Rev FY25",    value: "₹11,110 Cr" },
    strength: "App-download leader · Zepto Pass loyalty · Aggressive metros",
    weakness: "Profitability distant · High cash-burn",
    commission: "15–25%",
    bestFor: "Gen-Z beauty/BPC, quick-snack brands, café formats",
    insight: "FY25 revenue +150% YoY. DRHP filing Q1 '25. Targeting ~$5B IPO valuation."
  },
  {
    id: "bbnow", name: "BB Now", group: "quick",
    parent: "BigBasket / Tata", founded: 2022,
    metric1: { label: "Share",      value: "7%" },
    metric2: { label: "GMV est.",   value: "~$400M" },
    strength: "Grocery depth · Tata capital · Private-label leverage",
    weakness: "Late mover · Lower dark-store density",
    commission: "10–20%",
    bestFor: "Staples, dairy, grocery private labels",
    insight: "Expanding instant delivery across top 25 cities using BigBasket backend."
  },
  {
    id: "flipkartminutes", name: "Flipkart Minutes", group: "quick",
    parent: "Walmart / Flipkart", founded: 2024,
    metric1: { label: "Launched",  value: "Aug '24" },
    metric2: { label: "Status",    value: "Scaling" },
    strength: "Flipkart ecosystem · Walmart logistics muscle",
    weakness: "Starting dark-store density from near-zero",
    commission: "TBD",
    bestFor: "D2C piggybacking on existing Flipkart listings",
    insight: "Launched Aug 2024 in Bangalore, Delhi, Hyderabad. Category breadth to match Blinkit."
  },
  {
    id: "amazonnow", name: "Amazon Now", group: "quick",
    parent: "Amazon Inc.", founded: 2025,
    metric1: { label: "Launched", value: "Sept '25" },
    metric2: { label: "Stores",   value: "Early" },
    strength: "Amazon Prime integration · Fulfilment muscle",
    weakness: "Late to the race · Trailing dark-store footprint",
    commission: "TBD",
    bestFor: "Premium impulse D2C, electronics accessories, Prime-tier brands",
    insight: "10–15 min promise in top metros. Counterpunch to Blinkit's iPhone play."
  },
];

/* Quick Commerce GMV trajectory — FY20 to FY30 */
export const QC_MARKET = [
  { year: "FY20", gmv: 0.1,  actual: true },
  { year: "FY21", gmv: 0.3,  actual: true },
  { year: "FY22", gmv: 0.5,  actual: true },
  { year: "FY23", gmv: 1.4,  actual: true },
  { year: "FY24", gmv: 3.34, actual: true },
  { year: "FY25", gmv: 6.7,  actual: true },
  { year: "FY26", gmv: 10,   actual: false },
  { year: "FY27", gmv: 15,   actual: false },
  { year: "FY28", gmv: 22,   actual: false },
  { year: "FY29", gmv: 30,   actual: false },
  { year: "FY30", gmv: 40,   actual: false },
];

/* Quick Commerce market share (Q4 FY25 India Briefing + Akoi/DemandSage) */
export const QC_SHARE = [
  { name: "Blinkit",    value: 45 },
  { name: "Instamart",  value: 27 },
  { name: "Zepto",      value: 21 },
  { name: "BB Now",     value: 7  },
];

/* AOV trajectory — Economic Times, Blinkit investor disclosures */
export const QC_AOV = [
  { year: "2021", aov: 250 },
  { year: "2022", aov: 320 },
  { year: "2023", aov: 420 },
  { year: "2024", aov: 500 },
  { year: "2025", aov: 625 },
];

/* D2C challenges on marketplaces — founder-side friction matrix */
export const D2C_CHALLENGES = [
  { icon: "Percent",       title: "Commission Creep",      detail: "Rates 15–35% per category. Festive stack piles on ads + coupons + bank offers — all deducted from seller realisation.", impact: "Margin" },
  { icon: "Search",        title: "Discovery Dependence",  detail: "Platform algorithms decide who surfaces. Paid placements (PLA, sponsored) are becoming a prerequisite, not an add-on.", impact: "CAC" },
  { icon: "ArrowDownRight",title: "Price War Reflex",      detail: "Festive cycles train consumers to wait for 40–60% off. Brand pricing integrity erodes across all channels, not just the platform.", impact: "Pricing Power" },
  { icon: "Package",       title: "Returns Bleed",         detail: "30–40% return rate in fashion. Each return = reverse logistics + inspection + markdown. Apparel founders flag this as #1 killer.", impact: "Unit Econ" },
  { icon: "Users",         title: "Data Black Box",        detail: "Customer phone, email, repeat-purchase behaviour sits with the platform. You never own the relationship.", impact: "LTV" },
  { icon: "AlertCircle",   title: "Counterfeit Risk",      detail: "Grey-market sellers undercut authorised D2C listings, especially on Amazon & Flipkart. Brand integrity policing is a full-time cost.", impact: "Brand Trust" },
  { icon: "Clock",         title: "Working Capital",       detail: "Inventory on platform + 30–60 day settlement = cash-flow strain. Meesho payouts faster; Amazon/Flipkart slower.", impact: "Cash Burn" },
  { icon: "Layers",        title: "Lock-in Tax",           detail: "Once >30% of revenue comes from a single platform, commission negotiation leverage is gone. Diversification must be pre-planned.", impact: "Strategic Risk" },
];

/* Channel playbook matrix — where each channel earns its seat */
export const CHANNEL_PLAYBOOK = [
  { channel: "Own D2C site",          role: "Brand building · Highest LTV",            margin: "65–75%", caveat: "High CAC · Slow scale · Ads dependent" },
  { channel: "Amazon + Flipkart",     role: "Scale · Discovery · Validation",          margin: "35–50%", caveat: "Commission + ads + discounts stack" },
  { channel: "Myntra / Nykaa / AJIO", role: "Category authority · Premium perception", margin: "40–55%", caveat: "Higher curation scrutiny" },
  { channel: "Meesho / Shopsy",       role: "Tier 2/3 volume · Value positioning",     margin: "40–60%", caveat: "Low AOV · Unbranded peer pressure" },
  { channel: "Quick Commerce",        role: "Impulse · Convenience · Habit formation", margin: "30–45%", caveat: "Fast burn but builds category velocity" },
];
