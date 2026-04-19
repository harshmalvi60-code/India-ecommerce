import {
  BarChart, Bar, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ComposedChart, Line,
} from "recharts";
import { C } from "../design/tokens.js";
import { TIER_DATA, AGE_DATA, INCOME_DATA, BEHAVIOR_RADAR, CHANNEL_MIX } from "../data/consumer.js";
import { SectionLabel, DisplayHeading, MonoNum, Card } from "../ui/primitives.jsx";
import { chartTooltipStyle, chartTooltipItemStyle, chartTooltipLabelStyle } from "../ui/chart-theme.js";

export default function Consumer() {
  return (
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
      {/* Lede */}
      <div className="mb-8 sm:mb-10">
        <SectionLabel num="03">Consumer Insights</SectionLabel>
        <div className="mt-4 sm:mt-5">
          <DisplayHeading size="xl">
            The Indian D2C buyer is <em style={{color: C.terracotta, fontWeight: 340}}>no longer the Mumbai-Bengaluru millennial.</em>
          </DisplayHeading>
        </div>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base max-w-3xl" style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", color: C.inkMuted, fontWeight: 400}}>
          Tier 2 and Tier 3 cities now drive 58% of new D2C orders. Repeat behaviour is highest in Tier 3. The single biggest mistake founders make is mis-reading Bengaluru as India.
        </p>
      </div>

      {/* Tier + Age row */}
      <div className="grid grid-cols-12 gap-4 sm:gap-6 mb-8">
        <div className="col-span-12 lg:col-span-5">
          <SectionLabel num="FIG·05">Tier Distribution</SectionLabel>
          <Card pad="p-4 sm:p-6" className="mt-3">
            <div style={{width: "100%", height: 220}} className="sm:!h-[260px] lg:!h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={TIER_DATA} dataKey="value" nameKey="name"
                    cx="50%" cy="50%" innerRadius="40%" outerRadius="75%"
                    stroke={C.card} strokeWidth={2} startAngle={90} endAngle={-270}>
                    {TIER_DATA.map((e, i) => (<Cell key={i} fill={e.colour}/>))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}
                    formatter={(v) => [`${v}%`, "Share"]}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 mt-2">
              {TIER_DATA.map((t) => (
                <div key={t.name} className="text-center">
                  <div style={{width: 12, height: 4, background: t.colour, margin: "0 auto 6px", borderRadius: 1}}/>
                  <MonoNum size="md" color={C.ink}>{t.value}%</MonoNum>
                  <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase mt-1" style={{color: C.inkMuted}}>{t.name}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <SectionLabel num="FIG·06">Age Group × AOV</SectionLabel>
          <Card pad="p-4 sm:p-6" className="mt-3">
            <div style={{width: "100%", height: 220}} className="sm:!h-[260px] lg:!h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={AGE_DATA} margin={{top: 10, right: 20, left: 0, bottom: 0}}>
                  <CartesianGrid stroke={C.ruleLight} vertical={false}/>
                  <XAxis dataKey="group" tick={{fontSize: 10, fill: C.inkMuted}} axisLine={{stroke: C.ink}} tickLine={false}/>
                  <YAxis yAxisId="left" orientation="left" tick={{fontSize: 10, fill: C.inkMuted}} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} width={42}/>
                  <YAxis yAxisId="right" orientation="right" tick={{fontSize: 10, fill: C.inkMuted}} tickFormatter={v => `₹${v}`} axisLine={false} tickLine={false} width={50}/>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}/>
                  <Bar yAxisId="left" dataKey="share" fill={C.terracotta} name="Share (%)"/>
                  <Line yAxisId="right" type="monotone" dataKey="aov" stroke={C.ink} strokeWidth={2.5} dot={{r: 4, fill: C.gold, strokeWidth: 2, stroke: C.ink}} name="AOV (₹)"/>
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase" style={{color: C.inkMuted}}>
              25–34 dominates share. 35–44 dominates AOV. The earning, spending sweet spot.
            </div>
          </Card>
        </div>
      </div>

      {/* Income + Behavior radar */}
      <div className="grid grid-cols-12 gap-4 sm:gap-6 mb-8">
        <div className="col-span-12 lg:col-span-7">
          <SectionLabel num="FIG·07">Income Band × Tier</SectionLabel>
          <Card pad="p-4 sm:p-6" className="mt-3">
            <div style={{width: "100%", height: 240}} className="sm:!h-[280px] lg:!h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={INCOME_DATA} margin={{top: 10, right: 20, left: 0, bottom: 0}}>
                  <CartesianGrid stroke={C.ruleLight} vertical={false}/>
                  <XAxis dataKey="band" tick={{fontSize: 10, fill: C.inkMuted}} axisLine={{stroke: C.ink}} tickLine={false}/>
                  <YAxis tick={{fontSize: 10, fill: C.inkMuted}} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} width={42}/>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle} formatter={(v, n) => [`${v}%`, n]}/>
                  <Bar dataKey="tier1" stackId="a" fill={C.forest} name="Tier 1"/>
                  <Bar dataKey="tier2" stackId="a" fill={C.terracotta} name="Tier 2"/>
                  <Bar dataKey="tier3" stackId="a" fill={C.gold} name="Tier 3+"/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 sm:gap-6 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase" style={{color: C.inkMuted}}>
              <span><span style={{color: C.forest}}>◆</span> Tier 1</span>
              <span><span style={{color: C.terracotta}}>◆</span> Tier 2</span>
              <span><span style={{color: C.gold}}>◆</span> Tier 3+</span>
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <SectionLabel num="FIG·08">Behavioural Profile by Tier</SectionLabel>
          <Card pad="p-4 sm:p-6" className="mt-3">
            <div style={{width: "100%", height: 260}} className="sm:!h-[280px] lg:!h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={BEHAVIOR_RADAR}>
                  <PolarGrid stroke={C.ruleLight}/>
                  <PolarAngleAxis dataKey="dim" tick={{fontSize: 9, fill: C.ink}}/>
                  <PolarRadiusAxis domain={[0, 100]} tick={{fontSize: 8, fill: C.inkFaint}} stroke={C.rule}/>
                  <Radar name="Tier 1" dataKey="t1" stroke={C.forest} fill={C.forest} fillOpacity={0.14} strokeWidth={2}/>
                  <Radar name="Tier 2" dataKey="t2" stroke={C.terracotta} fill={C.terracotta} fillOpacity={0.14} strokeWidth={2}/>
                  <Radar name="Tier 3" dataKey="t3" stroke={C.gold} fill={C.gold} fillOpacity={0.14} strokeWidth={2}/>
                  <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}/>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Channel mix */}
      <div className="mb-8">
        <SectionLabel num="FIG·09">Channel Mix & Growth</SectionLabel>
        <div className="mt-3">
          <DisplayHeading size="md">Where the orders come from.</DisplayHeading>
        </div>
        <Card pad="p-4 sm:p-6" className="mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-0" style={{border: `1px solid ${C.rule}`}}>
            {CHANNEL_MIX.map((c, i) => (
              <div key={c.channel} className="p-4 sm:p-5"
                style={{
                  borderRight: `1px solid ${C.rule}`,
                  borderBottom: `1px solid ${C.rule}`,
                  background: C.card,
                }}>
                <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-3" style={{color: C.inkMuted}}>
                  {c.channel}
                </div>
                <div className="flex items-baseline gap-3">
                  <MonoNum size="lg" color={C.ink}>{c.share}%</MonoNum>
                </div>
                <div className="mt-2 h-1" style={{background: C.ruleLight}}>
                  <div style={{width: `${Math.min(c.share * 2, 100)}%`, height: "100%", background: C.terracotta}}/>
                </div>
                <div className="mt-3 font-mono text-[11px]" style={{color: C.positive}}>
                  ▲ {c.growth}% YoY
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs sm:text-sm" style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", color: C.inkMuted, fontWeight: 400}}>
            Marketplaces (Amazon, Flipkart, Nykaa) remain the volume engine. Quick-commerce is the fastest-growing channel — 72% YoY — forcing every D2C brand to rethink 10-minute fulfilment economics.
          </p>
        </Card>
      </div>

      {/* Verdict */}
      <Card pad="p-6 sm:p-8" className="mt-6">
        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          <div className="col-span-12 lg:col-span-3">
            <SectionLabel num="VERDICT">Strategic Verdict</SectionLabel>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <div className="text-xl sm:text-2xl leading-snug" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 600, color: C.ink, fontStyle:"italic"}}>
              "Build for Tier 2. Sell in Tier 1. Optimise for Tier 3."
            </div>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.inkMuted}}>
              Tier 1 has the AOV and the trend-setting, but saturation is real. Tier 2 has the share and the rising spend. Tier 3 has the repeat behaviour and the COD patience. A credible D2C brand in 2026 architecture — pricing ladders, language-localised ads, quick-commerce density — to serve all three without pretending they're the same customer.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
