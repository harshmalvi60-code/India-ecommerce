import { useState, useMemo } from "react";
import {
  AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Search } from "lucide-react";
import { C } from "../design/tokens.js";
import { CATEGORIES } from "../data/categories.js";
import { PRODUCTS } from "../data/products.js";
import { SectionLabel, DisplayHeading, MonoNum, Card, BarSplit } from "../ui/primitives.jsx";
import { chartTooltipStyle, chartTooltipItemStyle, chartTooltipLabelStyle } from "../ui/chart-theme.js";

export default function Research() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(PRODUCTS[0]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [mobileView, setMobileView] = useState("list"); // list | detail — only on mobile

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchQ = q.trim() === "" ||
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase());
      const matchC = categoryFilter === "all" || p.category === categoryFilter;
      return matchQ && matchC;
    });
  }, [q, categoryFilter]);

  return (
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
      {/* Lede */}
      <div className="mb-6 sm:mb-8 lg:mb-10">
        <SectionLabel num="04">Product Research Engine</SectionLabel>
        <div className="mt-4 sm:mt-5">
          <DisplayHeading size="xl">
            Search a product. Get a <em style={{color: C.terracotta, fontWeight: 340}}>launch thesis</em> in twenty seconds.
          </DisplayHeading>
        </div>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base max-w-3xl" style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", color: C.inkMuted, fontWeight: 400}}>
          Thirty-plus products across every major D2C category, each scored on market size, growth, pricing, competition, demand-supply gap, repeat behaviour, margins, and an overall opportunity score.
        </p>
      </div>

      {/* Search */}
      <Card pad="p-3 sm:p-4" className="mb-4 sm:mb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <Search size={18} style={{color: C.inkMuted, strokeWidth: 1.5, flexShrink: 0}}/>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder='e.g. "face serum", "millet", "mattress"'
            className="flex-1 bg-transparent outline-none text-sm sm:text-base lg:text-lg min-w-0"
            style={{fontFamily:"'Poppins', sans-serif", color: C.ink, fontStyle:"italic", fontWeight: 400}}
          />
          <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.18em] uppercase whitespace-nowrap" style={{color: C.inkFaint}}>
            {filtered.length} results
          </div>
        </div>
      </Card>

      {/* Category pills — scrollable on mobile */}
      <div className="flex gap-2 mb-6 sm:mb-8 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
        <PillButton active={categoryFilter === "all"} onClick={() => setCategoryFilter("all")}>All</PillButton>
        {CATEGORIES.map((c) => (
          <PillButton key={c.id} active={categoryFilter === c.id} onClick={() => setCategoryFilter(c.id)}>
            {c.short}
          </PillButton>
        ))}
      </div>

      {/* Mobile toggle: list ↔ detail */}
      <div className="flex lg:hidden mb-4 border" style={{borderColor: C.ink}}>
        {[
          { id: "list",   label: "Product List" },
          { id: "detail", label: selected ? selected.name : "Detail" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setMobileView(t.id)}
            className="flex-1 py-2.5 px-3 font-mono text-[10px] tracking-[0.18em] uppercase smooth"
            style={{
              background: mobileView === t.id ? C.ink : "transparent",
              color: mobileView === t.id ? C.paper : C.ink,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4 sm:gap-6">
        {/* Left — list */}
        <div
          className={`col-span-12 lg:col-span-4 ${mobileView === "list" ? "block" : "hidden"} lg:block`}
          style={{maxHeight: 900, overflowY: "auto"}}
        >
          <div className="space-y-px" style={{background: C.rule, border: `1px solid ${C.rule}`}}>
            {filtered.map((p) => {
              const isSel = selected && selected.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelected(p);
                    setMobileView("detail");
                  }}
                  className="w-full text-left p-3 sm:p-4 smooth block"
                  style={{background: isSel ? C.ink : C.card, color: isSel ? C.paper : C.ink}}
                >
                  <div className="flex items-baseline justify-between mb-1 gap-2">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono text-sm shrink-0" style={{color: isSel ? C.goldLight : C.terracotta}}>{p.icon}</span>
                      <span className="text-xs sm:text-sm truncate" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 600}}>{p.name}</span>
                    </div>
                    <MonoNum size="sm" color={isSel ? C.goldLight : (p.opportunity >= 85 ? C.positive : p.opportunity >= 70 ? C.terracotta : C.inkMuted)}>
                      {p.opportunity}
                    </MonoNum>
                  </div>
                  <div className="flex items-baseline justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.08em] sm:tracking-[0.1em]" style={{color: isSel ? C.paper : C.inkMuted}}>
                    <span className="truncate">₹{p.marketSizeCr} Cr · CAGR {p.cagr}%</span>
                    <span className="shrink-0 ml-2" style={{color: isSel ? C.goldLight : C.inkFaint}}>{p.competition}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right — detail */}
        <div className={`col-span-12 lg:col-span-8 ${mobileView === "detail" ? "block" : "hidden"} lg:block`}>
          {selected ? <ProductDashboard p={selected}/> : (
            <Card pad="p-8 sm:p-10">
              <div className="text-center text-sm" style={{color: C.inkMuted}}>Select a product to see the research thesis.</div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Pill button ──────────────────────────────────────────── */
const PillButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.18em] uppercase shrink-0 smooth"
    style={{
      background: active ? C.ink : "transparent",
      color: active ? C.paper : C.ink,
      border: `1px solid ${C.ink}`,
      borderRadius: 2,
    }}
  >
    {children}
  </button>
);

/* ─── Product dashboard (detail panel) ─────────────────────── */
const ProductDashboard = ({ p }) => {
  const trajectory = useMemo(() => {
    const arr = [];
    for (let i = 0; i <= 6; i++) {
      const y = 2024 + i;
      const size = p.marketSizeCr * Math.pow(1 + p.cagr / 100, i);
      arr.push({ year: String(y), size: Math.round(size) });
    }
    return arr;
  }, [p]);

  const metricsRadar = [
    { m: "Size",     v: Math.min(100, Math.round(p.marketSizeCr / 60)) },
    { m: "Growth",   v: Math.min(100, Math.round(p.cagr * 3)) },
    { m: "Margin",   v: p.margin },
    { m: "Repeat",   v: p.repeatRate },
    { m: "Low Comp", v: p.competition === "Low" ? 90 : p.competition === "Medium" ? 60 : 30 },
    { m: "Gap",      v: p.demandSupplyGap === "High" ? 90 : p.demandSupplyGap === "Medium" ? 60 : 30 },
  ];

  return (
    <div key={p.id} className="space-y-4">
      {/* Headline thesis */}
      <Card pad="p-4 sm:p-6 lg:p-7">
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          <div className="col-span-12 sm:col-span-8">
            <SectionLabel num="THESIS">{CATEGORIES.find((c) => c.id === p.category)?.name}</SectionLabel>
            <div className="mt-2 sm:mt-3">
              <DisplayHeading size="lg">{p.name}</DisplayHeading>
            </div>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", color: C.inkMuted, fontWeight: 400}}>
              {p.insight}
            </p>
          </div>
          <div className="col-span-12 sm:col-span-4 sm:text-right sm:pl-4 lg:pl-6 pt-4 sm:pt-0" style={{borderTop: `1px solid ${C.rule}`, borderLeft: "none"}}>
            <div className="sm:block" style={{borderLeft: `none`}}>
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase mb-2" style={{color: C.inkMuted}}>
                Opportunity Score
              </div>
              <div className="flex items-baseline gap-2 sm:justify-end">
                <MonoNum size="xl" color={p.opportunity >= 85 ? C.positive : p.opportunity >= 70 ? C.terracotta : C.inkMuted}>
                  {p.opportunity}
                </MonoNum>
                <span className="font-mono text-sm" style={{color: C.inkFaint}}>/100</span>
              </div>
              <div className="mt-2 font-mono text-[9px] sm:text-[10px] tracking-[0.18em] uppercase" style={{color: p.opportunity >= 85 ? C.positive : p.opportunity >= 70 ? C.terracotta : C.inkMuted}}>
                {p.opportunity >= 90 ? "Exceptional" : p.opportunity >= 80 ? "Strong" : p.opportunity >= 70 ? "Viable" : p.opportunity >= 55 ? "Cautious" : "Crowded"}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Metrics grid — 2 mobile, 4 tablet+ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-0" style={{border: `1px solid ${C.rule}`}}>
        {[
          { l: "Market 2024",    v: `₹${p.marketSizeCr} Cr` },
          { l: "Market 2030(E)", v: `₹${p.marketSize2030Cr} Cr` },
          { l: "Forward CAGR",   v: `${p.cagr}%`, colour: C.positive },
          { l: "Est. Margin",    v: `${p.margin}%` },
          { l: "ASP Range",      v: `₹${p.aspMin}–${p.aspMax}` },
          { l: "Ideal Launch",   v: `₹${p.launchMin}–${p.launchMax}`, colour: C.terracotta },
          { l: "Repeat Rate",    v: `${p.repeatRate}%` },
          { l: "Competition",    v: p.competition },
        ].map((m, i) => (
          <div key={i} className="p-3 sm:p-4"
            style={{
              background: C.card,
              borderRight: `1px solid ${C.rule}`,
              borderBottom: `1px solid ${C.rule}`,
            }}>
            <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2" style={{color: C.inkMuted}}>
              {m.l}
            </div>
            <MonoNum size="md" color={m.colour || C.ink}>{m.v}</MonoNum>
          </div>
        ))}
      </div>

      {/* Chart + radar */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-7">
          <Card pad="p-4 sm:p-6">
            <SectionLabel num="FIG">Growth Projection</SectionLabel>
            <div className="mb-2 mt-1 text-sm sm:text-base" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
              ₹{p.marketSizeCr} Cr → <strong style={{color: C.terracotta}}>₹{p.marketSize2030Cr} Cr</strong> by 2030
            </div>
            <div style={{width: "100%", height: 200}} className="sm:!h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trajectory} margin={{top: 10, right: 12, left: 0, bottom: 0}}>
                  <defs>
                    <linearGradient id={`pp-${p.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={C.terracotta} stopOpacity={0.32}/>
                      <stop offset="100%" stopColor={C.terracotta} stopOpacity={0.02}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={C.ruleLight} vertical={false}/>
                  <XAxis dataKey="year" tick={{fontSize: 10, fill: C.inkMuted}} axisLine={{stroke: C.ink}} tickLine={false}/>
                  <YAxis tick={{fontSize: 10, fill: C.inkMuted}} tickFormatter={v => `₹${v}`} axisLine={false} tickLine={false} width={48}/>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle} formatter={(v) => [`₹${v} Cr`, "Size"]}/>
                  <Area type="monotone" dataKey="size" stroke={C.terracotta} strokeWidth={2} fill={`url(#pp-${p.id})`} dot={{r: 3, fill: C.terracotta, strokeWidth: 0}}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <Card pad="p-4 sm:p-6">
            <SectionLabel num="PROFILE">Multi-Dimensional Fit</SectionLabel>
            <div style={{width: "100%", height: 200}} className="sm:!h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={metricsRadar}>
                  <PolarGrid stroke={C.ruleLight}/>
                  <PolarAngleAxis dataKey="m" tick={{fontSize: 9, fill: C.ink}}/>
                  <PolarRadiusAxis domain={[0, 100]} tick={false} stroke={C.rule}/>
                  <Radar dataKey="v" stroke={C.forest} fill={C.forest} fillOpacity={0.22} strokeWidth={2}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Audience + Pricing + Demand-supply — 3 col on lg, 1 col mobile */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card pad="p-4 sm:p-5">
            <SectionLabel num="ICP">Target Audience</SectionLabel>
            <div className="space-y-2.5 sm:space-y-3 mt-2">
              {[
                { l: "Primary",     v: p.audience.primary },
                { l: "City Tier",   v: p.audience.tier },
                { l: "Income Band", v: p.audience.income },
              ].map((row) => (
                <div key={row.l}>
                  <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase mb-1" style={{color: C.inkMuted}}>{row.l}</div>
                  <div className="text-xs sm:text-sm" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 500, color: C.ink}}>{row.v}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <Card pad="p-4 sm:p-5">
            <SectionLabel num="PRICE">Pricing Architecture</SectionLabel>
            <div className="relative pt-6 pb-3">
              <div className="h-1" style={{background: C.ruleLight}}/>
              {(() => {
                const range = p.aspMax - p.aspMin || 1;
                const leftMin = ((p.launchMin - p.aspMin) / range) * 100;
                const leftMax = ((p.launchMax - p.aspMin) / range) * 100;
                return (
                  <>
                    <div style={{position: "absolute", top: 24, left: `${leftMin}%`, width: `${leftMax - leftMin}%`, height: 4, background: C.terracotta}}/>
                    <div style={{position: "absolute", top: 14, left: `${leftMin}%`, transform: "translateX(-50%)"}} className="font-mono text-[9px]">
                      <span style={{color: C.terracotta}}>▼</span>
                    </div>
                    <div style={{position: "absolute", top: 14, left: `${leftMax}%`, transform: "translateX(-50%)"}} className="font-mono text-[9px]">
                      <span style={{color: C.terracotta}}>▼</span>
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="flex justify-between font-mono text-[10px] mt-1" style={{color: C.inkMuted}}>
              <span>₹{p.aspMin}</span>
              <span>₹{p.aspMax}</span>
            </div>
            <div className="mt-3 p-2.5 sm:p-3" style={{background: C.paperAlt}}>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase mb-1" style={{color: C.inkMuted}}>Ideal Launch Window</div>
              <MonoNum size="md" color={C.terracotta}>₹{p.launchMin} – ₹{p.launchMax}</MonoNum>
            </div>
          </Card>
        </div>

        <div className="col-span-12 md:col-span-12 lg:col-span-4">
          <Card pad="p-4 sm:p-5">
            <SectionLabel num="GAP">Demand vs Supply</SectionLabel>
            <div className="space-y-2.5 mt-3">
              <BarSplit label="Demand"      value={p.demandSupplyGap === "High" ? 90 : p.demandSupplyGap === "Medium" ? 72 : 58} color={C.terracotta}/>
              <BarSplit label="Supply"      value={p.demandSupplyGap === "High" ? 50 : p.demandSupplyGap === "Medium" ? 55 : 55} color={C.forest}/>
              <BarSplit label="Competition" value={p.competition === "High" ? 85 : p.competition === "Medium" ? 58 : 32} color={C.gold}/>
            </div>
            <div className="mt-3 pt-3 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase" style={{borderTop: `1px solid ${C.ruleLight}`, color: C.inkMuted}}>
              Gap: <strong style={{color: p.demandSupplyGap === "High" ? C.positive : p.demandSupplyGap === "Medium" ? C.terracotta : C.inkMuted}}>{p.demandSupplyGap}</strong>
            </div>
          </Card>
        </div>
      </div>

      {/* Top brands + unit econ */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-7">
          <Card pad="p-4 sm:p-5">
            <SectionLabel num="COMP">Top Brands in Market</SectionLabel>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.topBrands.map((b, i) => (
                <div key={b} className="px-2.5 sm:px-3 py-1 sm:py-1.5"
                  style={{background: i === 0 ? C.ink : "transparent", color: i === 0 ? C.paper : C.ink, border: `1px solid ${C.ink}`, borderRadius: 2, fontFamily:"'Poppins', sans-serif", fontWeight: 500, fontSize: 12}}>
                  {b}
                  {i === 0 && <span className="ml-2 font-mono text-[9px] tracking-[0.2em]" style={{color: C.goldLight}}>LEADER</span>}
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <Card pad="p-4 sm:p-5">
            <SectionLabel num="ECON">Estimated Unit Economics</SectionLabel>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {[
                { l: "Avg COGS",       v: `${100 - p.margin}%`, c: C.ink },
                { l: "Gross Margin",   v: `${p.margin}%`,        c: C.positive },
                { l: "Repeat Rate",    v: `${p.repeatRate}%`,    c: C.ink },
                { l: "LTV Multiplier", v: `${(1 + (p.repeatRate / 100) * 2.5).toFixed(1)}×`, c: C.ink },
              ].map((row) => (
                <div key={row.l}>
                  <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase mb-1" style={{color: C.inkMuted}}>{row.l}</div>
                  <MonoNum size="md" color={row.c}>{row.v}</MonoNum>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
