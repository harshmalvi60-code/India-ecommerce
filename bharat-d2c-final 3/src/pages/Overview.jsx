import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
  ComposedChart,
} from "recharts";
import { C } from "../design/tokens.js";
import { D2C_MARKET, HERO_STATS } from "../data/market.js";
import { CATEGORIES } from "../data/categories.js";
import { SectionLabel, DisplayHeading, MonoNum, Card } from "../ui/primitives.jsx";
import { chartTooltipStyle, chartTooltipItemStyle, chartTooltipLabelStyle } from "../ui/chart-theme.js";

export default function Overview() {
  const categoryShare = CATEGORIES.map((c) => ({
    name: c.short,
    size: c.size2024,
    colour:
      c.id === "fashion"     ? "#7A1F0C" :   // darkest burnt
      c.id === "beauty"      ? "#A12816" :   // deep
      c.id === "food"        ? "#B8321A" :   // primary terracotta
      c.id === "health"      ? "#C44818" :   // burnt mid
      c.id === "electronics" ? "#D2511E" :   // mid
      c.id === "home"        ? "#DC5A1F" :   // mid-orange
      c.id === "jewelry"     ? "#E26A28" :   // bright-mid
      c.id === "fitness"     ? "#E8752E" :   // bright
      c.id === "grooming"    ? "#EE8A48" :   // light-bright
      c.id === "baby"        ? "#F2A06A" :   // peachy
      c.id === "pet"         ? "#F6BB8C" :   // light peach
                               C.inkFaint,
  }));

  const cagrSorted = [...CATEGORIES].sort((a, b) => b.cagr - a.cagr);

  return (
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
      {/* ─── Editorial lede + hero stats ────────────────── */}
      <div
        className="grid grid-cols-12 gap-6 lg:gap-8 mb-10 sm:mb-14 lg:mb-16 pb-8 sm:pb-10 lg:pb-12"
        style={{borderBottom: `1px solid ${C.rule}`}}
      >
        <div className="col-span-12 lg:col-span-7">
          <SectionLabel num="01">The State of D2C — 2026</SectionLabel>
          <div className="mt-4 sm:mt-5 lg:mt-6">
            <DisplayHeading size="xl">
              India's consumer internet matured into a <em style={{color: C.terracotta, fontWeight: 340}}>$60 billion</em> direct economy. 800+ brands are rewriting how India shops.
            </DisplayHeading>
          </div>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed max-w-2xl" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.inkMuted}}>
            The D2C segment — brands that sell to end consumers without the traditional distributor-retailer lattice — is projected to cross <strong style={{color: C.ink}}>$100 billion by 2027</strong> at a 40% CAGR, per IBEF. Tier 2 and Tier 3 cities now account for 58% of new orders. This brief maps the opportunity, category by category.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col justify-end">
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            {HERO_STATS.slice(0, 4).map((s) => (
              <div key={s.label} className="pl-3 sm:pl-4" style={{borderLeft: `2px solid ${C.ink}`}}>
                <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-1" style={{color: C.inkMuted}}>
                  {s.label}
                </div>
                <MonoNum size="lg">{s.value}</MonoNum>
                <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] mt-1" style={{color: C.inkFaint}}>
                  {s.sub} · <span style={{color: C.positive}}>{s.delta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Headline chart ──────────────────────────────── */}
      <div className="mb-10 sm:mb-14 lg:mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5 sm:mb-6">
          <div>
            <SectionLabel num="FIG·01">India D2C Market Size, 2019–2030</SectionLabel>
            <div className="mt-3">
              <DisplayHeading size="lg">The long wave: $12B → $168B in eleven years.</DisplayHeading>
            </div>
          </div>
          <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.22em] uppercase sm:text-right" style={{color: C.inkMuted}}>
            All figures in USD billion<br className="hidden sm:inline"/>
            <span className="sm:hidden"> · </span>Source: IBEF, RedSeer, Inc42
          </div>
        </div>

        <Card pad="p-4 sm:p-6 lg:p-8">
          <div style={{width: "100%", height: 280}} className="sm:!h-[340px] lg:!h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={D2C_MARKET} margin={{top: 20, right: 20, left: 0, bottom: 10}}>
                <defs>
                  <linearGradient id="d2cGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={C.terracotta} stopOpacity={0.35}/>
                    <stop offset="100%" stopColor={C.terracotta} stopOpacity={0.03}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={C.ruleLight} vertical={false}/>
                <XAxis dataKey="year" stroke={C.inkMuted}
                  tick={{fontSize: 10, fill: C.inkMuted}}
                  axisLine={{stroke: C.ink}} tickLine={false}/>
                <YAxis stroke={C.inkMuted}
                  tick={{fontSize: 10, fill: C.inkMuted}}
                  tickFormatter={(v) => `$${v}B`}
                  axisLine={false} tickLine={false} width={48}/>
                <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}
                  formatter={(v) => [`$${v}B`, "Market"]}/>
                <ReferenceLine x="2024" stroke={C.ink} strokeDasharray="2 3" label={{
                  value: "projection →", position: "top", fontSize: 10, fill: C.inkMuted,
                }}/>
                <Area type="monotone" dataKey="size" stroke={C.terracotta} strokeWidth={2.5}
                  fill="url(#d2cGrad)" dot={{r: 3, fill: C.terracotta, strokeWidth: 0}}
                  activeDot={{r: 5, fill: C.terracotta}}/>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase"
               style={{borderTop: `1px solid ${C.ruleLight}`, color: C.inkMuted}}>
            <span><span style={{color: C.terracotta}}>◆</span> Actual (2019–2024)</span>
            <span><span style={{color: C.gold}}>◆</span> Projection (2025–2030)</span>
            <span className="w-full sm:w-auto sm:ml-auto">5-yr CAGR (2019–24): <strong style={{color: C.ink}}>37.9%</strong></span>
            <span>Forward CAGR (2024–30): <strong style={{color: C.ink}}>18.7%</strong></span>
          </div>
        </Card>
      </div>

      {/* ─── Category share + CAGR leaderboard ────────────── */}
      <div className="grid grid-cols-12 gap-6 lg:gap-8 mb-10 sm:mb-14 lg:mb-16">
        <div className="col-span-12 lg:col-span-5">
          <SectionLabel num="FIG·02">Market Share by Category</SectionLabel>
          <div className="mt-3">
            <DisplayHeading size="md">Where the $60B sits.</DisplayHeading>
          </div>
          <Card pad="p-4 sm:p-6" className="mt-4">
            <div style={{width: "100%", height: 260}} className="sm:!h-[300px] lg:!h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryShare} dataKey="size" nameKey="name"
                    cx="50%" cy="50%" innerRadius="45%" outerRadius="82%"
                    stroke={C.card} strokeWidth={2}>
                    {categoryShare.map((e, i) => (<Cell key={i} fill={e.colour}/>))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}
                    formatter={(v) => [`$${v}B`, "Market"]}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2 font-mono text-[9px] sm:text-[10px] tracking-[0.1em] uppercase" style={{color: C.inkMuted}}>
              {categoryShare.map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <span style={{width: 8, height: 8, background: c.colour, flexShrink: 0, borderRadius: 1}}/>
                  <span style={{color: C.ink}} className="truncate">{c.name}</span>
                  <span className="ml-auto whitespace-nowrap">${c.size}B</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <SectionLabel num="FIG·03">Growth Leaderboard</SectionLabel>
          <div className="mt-3">
            <DisplayHeading size="md">Fastest-growing categories, 2024–2030.</DisplayHeading>
          </div>
          <Card pad="p-4 sm:p-6" className="mt-4">
            <div className="space-y-2.5 sm:space-y-3">
              {cagrSorted.map((c, i) => {
                const max = cagrSorted[0].cagr;
                const pct = (c.cagr / max) * 100;
                return (
                  <div key={c.id} className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                    <div className="font-mono text-[9px] sm:text-[10px] w-5 sm:w-6 shrink-0" style={{color: C.inkFaint}}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="w-20 sm:w-28 lg:w-36 text-xs sm:text-sm truncate" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 500, color: C.ink}}>
                      {c.short}
                    </div>
                    <div className="flex-1 h-5 sm:h-6 relative" style={{background: C.ruleLight}}>
                      <div style={{
                        width: `${pct}%`, height: "100%",
                        background: i < 3 ? C.terracotta : i < 6 ? C.forest : C.gold,
                        transition: "width .5s ease",
                      }}/>
                    </div>
                    <MonoNum size="sm" color={C.ink}>{c.cagr.toFixed(1)}%</MonoNum>
                    <div className="hidden sm:block w-24 text-right font-mono text-[10px] shrink-0" style={{color: C.inkMuted}}>
                      ${c.size2024}B → <strong style={{color: C.ink}}>${c.size2030}B</strong>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase" style={{borderTop: `1px solid ${C.ruleLight}`, color: C.inkMuted}}>
              Pet & Baby care lead — India's structural premiumisation at work.
            </div>
          </Card>
        </div>
      </div>

      {/* ─── Macro drivers grid ───────────────────────────── */}
      <div className="mb-10 sm:mb-14 lg:mb-16">
        <SectionLabel num="FIG·04">Macro Drivers</SectionLabel>
        <div className="mt-3">
          <DisplayHeading size="lg">Why the India D2C moment is structural, not cyclical.</DisplayHeading>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 mt-5 sm:mt-6" style={{border: `1px solid ${C.rule}`}}>
          {[
            { k: "954M",    l: "Internet users (2024)",        src: "TRAI" },
            { k: "270M",    l: "Online shoppers",              src: "Bain-Flipkart" },
            { k: "58%",     l: "Orders from T2/T3",            src: "RedSeer" },
            { k: "70–80%",  l: "Quick-commerce CAGR",          src: "IBEF" },
            { k: "30%",     l: "BPC repeat rate",              src: "GoKwik" },
            { k: "14%",     l: "Online share of retail (2030)", src: "IBEF" },
            { k: "2.5B",    l: "D2C shipments by 2030",        src: "Bain-Flipkart" },
            { k: "$4,000",  l: "Per-capita GDP by 2030",       src: "IMF/Bain" },
          ].map((s, i) => {
            // 2-col mobile: borderRight on even, borderBottom on top row (i<6)
            // 4-col sm+: borderRight except last of each row, borderBottom on top row (i<4)
            const mobileBorderR = i % 2 === 0;
            const mobileBorderB = i < 6;
            const desktopBorderR = (i + 1) % 4 !== 0;
            const desktopBorderB = i < 4;
            return (
              <div key={i} className="p-4 sm:p-5"
                style={{
                  borderRight: (mobileBorderR || desktopBorderR) ? `1px solid ${C.rule}` : "none",
                  borderBottom: (mobileBorderB || desktopBorderB) ? `1px solid ${C.rule}` : "none",
                  background: C.card,
                }}>
                <MonoNum size="lg" color={C.terracotta}>{s.k}</MonoNum>
                <div className="mt-1 text-[11px] sm:text-xs" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 500, color: C.ink}}>
                  {s.l}
                </div>
                <div className="font-mono text-[9px] tracking-[0.12em] sm:tracking-[0.15em] uppercase mt-1.5" style={{color: C.inkFaint}}>
                  Source · {s.src}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
