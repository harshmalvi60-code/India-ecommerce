import { useState, useMemo } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { ChevronRight } from "lucide-react";
import { C } from "../design/tokens.js";
import { CATEGORIES } from "../data/categories.js";
import { SectionLabel, DisplayHeading, MonoNum, Card, PillTag } from "../ui/primitives.jsx";
import { chartTooltipStyle, chartTooltipItemStyle, chartTooltipLabelStyle } from "../ui/chart-theme.js";

export default function Categories() {
  const [selected, setSelected] = useState(CATEGORIES[0]);

  return (
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
      <div className="mb-8 sm:mb-10">
        <SectionLabel num="02">Category Intelligence</SectionLabel>
        <div className="mt-4 sm:mt-5">
          <DisplayHeading size="xl">
            Eleven categories. <em style={{color: C.terracotta, fontWeight: 340}}>Different rules.</em> Different opportunities.
          </DisplayHeading>
        </div>
      </div>

      {/* Category grid — 2 col mobile, 3 tablet, 4 desktop */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px mb-10 sm:mb-12"
        style={{background: C.rule, border: `1px solid ${C.rule}`}}
      >
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          const isSel = selected.id === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className="text-left p-4 sm:p-5 smooth"
              style={{
                background: isSel ? C.ink : C.card,
                color: isSel ? C.paper : C.ink,
              }}
            >
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <Icon size={20} style={{color: isSel ? C.goldLight : C.terracotta, strokeWidth: 1.25}}/>
                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.18em]" style={{color: isSel ? C.goldLight : C.inkFaint}}>
                  {c.share}% share
                </span>
              </div>
              <div className="text-sm sm:text-base leading-tight mb-2" style={{fontFamily:"'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "-0.01em"}}>
                {c.name}
              </div>
              <div className="flex items-baseline gap-2 mt-3">
                <MonoNum size="md" color={isSel ? C.paper : C.ink}>${c.size2024}B</MonoNum>
                <span className="font-mono text-[9px] sm:text-[10px]" style={{color: isSel ? C.goldLight : C.positive}}>
                  ▲ {c.cagr.toFixed(1)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <CategoryDetail category={selected}/>
    </div>
  );
}

const CategoryDetail = ({ category }) => {
  const growthPath = useMemo(() => {
    const years = 7;
    const arr = [];
    for (let i = 0; i <= years; i++) {
      const year = 2023 + i;
      const y = category.size2024 * Math.pow(1 + category.cagr / 100, i - 1);
      arr.push({ year: String(year), size: +y.toFixed(2) });
    }
    return arr;
  }, [category]);

  return (
    <div key={category.id}>
      <div className="grid grid-cols-12 gap-4 sm:gap-6">
        {/* Headline */}
        <div className="col-span-12 pb-5 sm:pb-6 mb-2 sm:mb-4" style={{borderBottom: `1px solid ${C.rule}`}}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <SectionLabel num="02·A">Category Deep-Dive</SectionLabel>
              <div className="mt-3">
                <DisplayHeading size="lg">{category.name}</DisplayHeading>
              </div>
              <p className="mt-3 text-sm sm:text-base max-w-3xl" style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", fontWeight: 400, color: C.inkMuted}}>
                {category.insight}
              </p>
            </div>
            <div className="flex lg:block items-baseline gap-4 lg:text-right">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase lg:mb-1" style={{color: C.inkMuted}}>
                Opportunity Score
              </div>
              <MonoNum size="xl" color={category.opportunity >= 85 ? C.positive : category.opportunity >= 70 ? C.terracotta : C.inkMuted}>
                {category.opportunity}
              </MonoNum>
              <div className="hidden lg:block font-mono text-[9px] tracking-[0.18em]" style={{color: C.inkFaint}}>
                OUT OF 100
              </div>
            </div>
          </div>
        </div>

        {/* Metric strip — 2 col mobile, 3 tablet, 6 desktop */}
        <div
          className="col-span-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 mb-2"
          style={{border: `1px solid ${C.rule}`}}
        >
          {[
            { l: "Market 2024",     v: `$${category.size2024}B`,      sub: "India D2C" },
            { l: "Market 2030(E)",  v: `$${category.size2030}B`,      sub: "Projection" },
            { l: "Forward CAGR",    v: `${category.cagr.toFixed(1)}%`, sub: "2024–30" },
            { l: "Active Brands",   v: category.brands.toString(),    sub: "tracked" },
            { l: "Competition",     v: category.competition,          sub: "intensity" },
            { l: "Share of D2C",    v: `${category.share}%`,          sub: "of total" },
          ].map((m, i) => (
            <div key={i} className="p-4 sm:p-5"
              style={{
                background: C.card,
                borderRight: `1px solid ${C.rule}`,
                borderBottom: `1px solid ${C.rule}`,
              }}>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2" style={{color: C.inkMuted}}>
                {m.l}
              </div>
              <MonoNum size="lg" color={C.ink}>{m.v}</MonoNum>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase mt-1" style={{color: C.inkFaint}}>
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Growth chart */}
        <div className="col-span-12 lg:col-span-8">
          <Card pad="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <div>
                <SectionLabel num="FIG">Market Size Trajectory</SectionLabel>
                <div className="text-base sm:text-lg mt-1" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
                  {category.short} · 2023–2030
                </div>
              </div>
              <div>
                <PillTag variant={category.competition === "High" ? "high" : category.competition === "Medium" ? "medium" : "low"}>
                  {category.competition} competition
                </PillTag>
              </div>
            </div>
            <div style={{width: "100%", height: 220}} className="sm:!h-[260px] lg:!h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthPath} margin={{top: 10, right: 12, left: 0, bottom: 0}}>
                  <defs>
                    <linearGradient id={`g-${category.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={C.forest} stopOpacity={0.28}/>
                      <stop offset="100%" stopColor={C.forest} stopOpacity={0.02}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={C.ruleLight} vertical={false}/>
                  <XAxis dataKey="year" tick={{fontSize: 10, fill: C.inkMuted}} axisLine={{stroke: C.ink}} tickLine={false}/>
                  <YAxis tick={{fontSize: 10, fill: C.inkMuted}} tickFormatter={v => `$${v}B`} axisLine={false} tickLine={false} width={48}/>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle} formatter={(v) => [`$${v}B`, "Size"]}/>
                  <Area type="monotone" dataKey="size" stroke={C.forest} strokeWidth={2.5} fill={`url(#g-${category.id})`} dot={{r: 3, fill: C.forest, strokeWidth: 0}}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Sub-categories + top players */}
        <div className="col-span-12 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <Card>
            <SectionLabel num="SUB">Sub-segments</SectionLabel>
            <div className="mt-2 space-y-1.5 sm:space-y-2">
              {category.subcategories.map((s) => (
                <div key={s} className="py-1.5 sm:py-2 flex items-center justify-between" style={{borderBottom: `1px solid ${C.ruleLight}`}}>
                  <span className="text-xs sm:text-sm" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>{s}</span>
                  <ChevronRight size={14} style={{color: C.inkFaint}}/>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <SectionLabel num="LEAD">Top Players</SectionLabel>
            <div className="mt-2 space-y-1.5 sm:space-y-2">
              {category.topPlayers.map((p, i) => (
                <div key={p} className="flex items-baseline gap-3">
                  <span className="font-mono text-[9px] sm:text-[10px]" style={{color: C.inkFaint}}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xs sm:text-sm" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 500, color: C.ink}}>{p}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
