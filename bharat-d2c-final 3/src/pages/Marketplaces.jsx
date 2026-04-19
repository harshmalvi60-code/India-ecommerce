import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
  ComposedChart, Line,
} from "recharts";
import {
  Search, Percent, ArrowDownRight, Package, Users, AlertCircle, Clock, Layers,
} from "lucide-react";
import { C } from "../design/tokens.js";
import {
  ECOM_MARKET, MARKETPLACE_HERO, MARKETPLACES,
  QC_MARKET, QC_SHARE, QC_AOV, D2C_CHALLENGES, CHANNEL_PLAYBOOK,
} from "../data/marketplaces.js";
import { SectionLabel, DisplayHeading, MonoNum, Divider, PillTag } from "../ui/primitives.jsx";
import { chartTooltipStyle, chartTooltipItemStyle, chartTooltipLabelStyle } from "../ui/chart-theme.js";

const CHALLENGE_ICON_MAP = {
  Percent, Search, ArrowDownRight, Package, Users, AlertCircle, Clock, Layers,
};

export default function Marketplaces() {
  const [qcTab, setQcTab] = useState("gmv");

  const horizontal    = MARKETPLACES.filter((m) => m.group === "horizontal");
  const vertical      = MARKETPLACES.filter((m) => m.group === "vertical");
  const conglomerates = MARKETPLACES.filter((m) => m.group === "conglomerate" || m.group === "value");
  const quick         = MARKETPLACES.filter((m) => m.group === "quick");

  return (
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">

      {/* ─── Editorial lede ─────────────────────────────── */}
      <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8 mb-10 sm:mb-14 lg:mb-16">
        <div className="col-span-12 lg:col-span-4">
          <SectionLabel num="05">The Marketplace Universe</SectionLabel>
          <div className="mt-4 sm:mt-5 lg:mt-6">
            <DisplayHeading size="lg">
              Four battlefronts,<br/>
              <em style={{fontWeight: 400}}>one founder's choice.</em>
            </DisplayHeading>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-8 flex items-end">
          <p className="text-base sm:text-lg leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.inkMuted}}>
            India's e-commerce is a <em>$125 billion</em> market in 2024 — projected to hit <em>$325 billion</em> by 2030 at a 21% CAGR. But the market is not one place. It is four: the horizontal giants (Amazon, Flipkart, Meesho) fighting for scale; the vertical leaders (Myntra, Nykaa, AJIO, FirstCry) owning category authority; the conglomerate plays (JioMart, BigBasket, Tata CLiQ) leveraging legacy muscle; and the 10-minute insurgents (Blinkit, Zepto, Instamart) rewriting what <em>fast</em> means. A D2C brand cannot afford to win one and ignore the others.
          </p>
        </div>
      </div>

      {/* ─── Hero stats strip — 2/4 col ───────────────── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-0 mb-10 sm:mb-14 lg:mb-16"
        style={{borderTop: `2px solid ${C.ink}`, borderBottom: `2px solid ${C.ink}`}}
      >
        {MARKETPLACE_HERO.map((s, i) => {
          const mobileBR = i % 2 === 0;
          const mobileBB = i < 2;
          const desktopBR = i < 3;
          return (
            <div key={i} className="py-5 sm:py-7 lg:py-8 px-4 sm:px-5 lg:px-6"
              style={{
                borderRight: (mobileBR || desktopBR) ? `1px solid ${C.rule}` : "none",
                borderBottom: mobileBB ? `1px solid ${C.rule}` : "none",
              }}>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2 sm:mb-3" style={{color: C.inkMuted}}>
                {s.label}
              </div>
              <MonoNum size="xl" color={C.ink}>{s.value}</MonoNum>
              <div className="text-[11px] sm:text-xs mt-2 sm:mt-3" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted, fontStyle:"italic"}}>
                {s.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── E-com trajectory chart ─────────────────────── */}
      <div className="mb-10 sm:mb-14 lg:mb-16">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <SectionLabel num="5.1">E-Commerce Trajectory</SectionLabel>
            <div className="mt-3">
              <DisplayHeading size="md">
                The market is tripling.<br/>
                <em style={{fontWeight: 400}}>Quick commerce is 10×-ing.</em>
              </DisplayHeading>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 font-mono text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase" style={{color: C.inkMuted}}>
            <div className="flex items-center gap-2">
              <div style={{width: 12, height: 2, background: C.terracotta}}/>E-com ($B)
            </div>
            <div className="flex items-center gap-2">
              <div style={{width: 12, height: 2, background: C.forest}}/>Q-Com ($B)
            </div>
            <div className="flex items-center gap-2">
              <div style={{width: 12, borderTop: `2px dashed ${C.inkMuted}`}}/>Projection
            </div>
          </div>
        </div>

        <div style={{width: "100%", height: 280}} className="sm:!h-[340px] lg:!h-[380px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={ECOM_MARKET} margin={{top: 20, right: 10, left: 0, bottom: 0}}>
              <CartesianGrid stroke={C.rule} vertical={false}/>
              <XAxis dataKey="year" tick={{fill: C.inkMuted, fontSize: 10}} axisLine={{stroke: C.ink}} tickLine={false}/>
              <YAxis yAxisId="left"  tick={{fill: C.inkMuted, fontSize: 10}} axisLine={false} tickLine={false} width={38}/>
              <YAxis yAxisId="right" orientation="right" tick={{fill: C.inkMuted, fontSize: 10}} axisLine={false} tickLine={false} width={32}/>
              <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}/>
              <ReferenceLine yAxisId="left" x="2024" stroke={C.inkMuted} strokeDasharray="4 4" label={{value: "Actual → Projection", fill: C.inkMuted, fontSize: 10, position: "top"}}/>
              <Area yAxisId="left"  type="monotone" dataKey="size" stroke={C.terracotta} fill={C.terracotta} fillOpacity={0.12} strokeWidth={2.5} name="India E-com ($B)"/>
              <Bar  yAxisId="right" dataKey="qc" fill={C.forest} opacity={0.85} name="Q-Commerce ($B)" barSize={10}/>
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 sm:mt-6 text-xs sm:text-sm leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted, fontStyle:"italic"}}>
          Quick commerce was $0.1B in FY20. Six years later it's crossing $6.7B. By 2030 it will be a larger GMV pool than the entire Indian e-com market was in 2018. This is not a channel — it's a new default for <em>impulse, convenience and gifting</em>.
        </div>
      </div>

      <Divider thick/>

      {/* ─── 5.2 HORIZONTAL GIANTS ─────────────────────── */}
      <SectionHeader num="5.2" heading="The 80% pie." sub="3 players · ~80% online retail" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
        {horizontal.map((m) => <MarketplaceCard key={m.id} m={m}/>)}
      </div>

      {/* ─── 5.3 VERTICAL LEADERS ──────────────────────── */}
      <SectionHeader num="5.3" heading="Category authority." sub="4 platforms · category-led buying" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-10 sm:mb-14 lg:mb-16">
        {vertical.map((m) => <MarketplaceCard key={m.id} m={m} compact/>)}
      </div>

      {/* ─── 5.4 CONGLOMERATES & VALUE ─────────────────── */}
      <SectionHeader num="5.4" heading="Legacy muscle. Value tail." sub="Reliance · Tata · Value players" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-10 sm:mb-14 lg:mb-16">
        {conglomerates.map((m) => <MarketplaceCard key={m.id} m={m} compact/>)}
      </div>

      <Divider thick/>

      {/* ─── 5.5 QUICK DELIVERY ERA ────────────────────── */}
      <div className="mt-10 sm:mt-14 lg:mt-16 mb-10 sm:mb-14 lg:mb-16">
        <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8 mb-8 sm:mb-10">
          <div className="col-span-12 lg:col-span-4">
            <SectionLabel num="5.5">The 10-Minute Insurgency</SectionLabel>
            <div className="mt-4 sm:mt-5 lg:mt-6">
              <DisplayHeading size="lg">
                Quick commerce<br/>
                <em style={{fontWeight: 400}}>rewrote the rules.</em>
              </DisplayHeading>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 flex items-end">
            <p className="text-sm sm:text-base leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.inkMuted}}>
              In 2021, no Indian believed in sub-30-minute grocery. By 2024 it's a <em>$6.7B</em> GMV engine handling two-thirds of all e-grocery orders. 1,200+ dark stores. 124 cities. Sub-13-minute averages. Blinkit selling iPhones. Instamart selling gifting. Zepto filing for IPO. What started as grocery has become <em>the impulse layer</em> of Indian commerce — and it's eating into beauty, electronics, fashion and even celebratory spends. A D2C brand that doesn't plan for a quick-commerce play is playing with yesterday's playbook.
            </p>
          </div>
        </div>

        {/* Stats strip — 2/3/5 col responsive */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-0 mb-8 sm:mb-10 lg:mb-12"
          style={{borderTop: `2px solid ${C.ink}`, borderBottom: `2px solid ${C.ink}`}}
        >
          {[
            { label: "Market Size 2024",  value: "$6.7B",  sub: "From $0.5B in FY22" },
            { label: "Growth FY22→FY24",  value: "+280%",  sub: "5× in 24 months" },
            { label: "Dark Stores",       value: "1,200+", sub: "Top 3 combined" },
            { label: "Cities Covered",    value: "124",    sub: "Metros + Tier-1" },
            { label: "Avg Delivery",      value: "13 min", sub: "Instamart FY25" },
          ].map((s, i) => (
            <div key={i} className="py-4 sm:py-5 lg:py-6 px-4 sm:px-5"
              style={{borderRight: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}`}}>
              <div className="font-mono text-[9px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-1.5 sm:mb-2" style={{color: C.inkMuted}}>
                {s.label}
              </div>
              <MonoNum size="lg" color={C.forest}>{s.value}</MonoNum>
              <div className="text-[10px] sm:text-[11px] mt-1.5 sm:mt-2" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted, fontStyle:"italic"}}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Q-com triptych — chart + right rail */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8 mb-10 sm:mb-12">
          <div className="col-span-12 lg:col-span-8">
            <div className="flex items-center gap-3 sm:gap-5 lg:gap-6 mb-4 sm:mb-5 overflow-x-auto no-scrollbar">
              {[
                { id: "gmv",   label: "GMV Growth"   },
                { id: "share", label: "Market Share" },
                { id: "aov",   label: "AOV Rising"   },
              ].map((t) => (
                <button key={t.id} onClick={() => setQcTab(t.id)}
                  className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase pb-2 shrink-0 smooth"
                  style={{
                    color: qcTab === t.id ? C.ink : C.inkMuted,
                    borderBottom: qcTab === t.id ? `2px solid ${C.terracotta}` : "2px solid transparent",
                    fontWeight: qcTab === t.id ? 600 : 400,
                  }}>
                  {t.label}
                </button>
              ))}
            </div>

            <div style={{width: "100%", height: 240}} className="sm:!h-[280px] lg:!h-[320px]">
              {qcTab === "gmv" && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={QC_MARKET} margin={{top: 20, right: 10, left: 0, bottom: 0}}>
                    <defs>
                      <linearGradient id="qcGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={C.forest} stopOpacity={0.4}/>
                        <stop offset="100%" stopColor={C.forest} stopOpacity={0.02}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={C.rule} vertical={false}/>
                    <XAxis dataKey="year" tick={{fill: C.inkMuted, fontSize: 10}} axisLine={{stroke: C.ink}} tickLine={false}/>
                    <YAxis tick={{fill: C.inkMuted, fontSize: 10}} axisLine={false} tickLine={false} width={36}/>
                    <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}/>
                    <ReferenceLine x="FY25" stroke={C.inkMuted} strokeDasharray="4 4" label={{value: "Projection →", fill: C.inkMuted, fontSize: 10, position: "top"}}/>
                    <Area type="monotone" dataKey="gmv" stroke={C.forest} strokeWidth={2.5} fill="url(#qcGrad)" name="Q-Com GMV ($B)"/>
                  </AreaChart>
                </ResponsiveContainer>
              )}
              {qcTab === "share" && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={QC_SHARE} cx="50%" cy="50%" innerRadius="40%" outerRadius="80%" dataKey="value"
                      label={({ name, value }) => `${name} · ${value}%`} labelLine={false}
                      style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 10}}>
                      {QC_SHARE.map((entry, i) => {
                        const cols = [C.terracotta, C.forest, C.gold, C.inkMuted];
                        return <Cell key={i} fill={cols[i]}/>;
                      })}
                    </Pie>
                    <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}/>
                  </PieChart>
                </ResponsiveContainer>
              )}
              {qcTab === "aov" && (
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={QC_AOV} margin={{top: 20, right: 10, left: 0, bottom: 0}}>
                    <CartesianGrid stroke={C.rule} vertical={false}/>
                    <XAxis dataKey="year" tick={{fill: C.inkMuted, fontSize: 10}} axisLine={{stroke: C.ink}} tickLine={false}/>
                    <YAxis tick={{fill: C.inkMuted, fontSize: 10}} axisLine={false} tickLine={false} width={48}/>
                    <Tooltip contentStyle={chartTooltipStyle} itemStyle={chartTooltipItemStyle} labelStyle={chartTooltipLabelStyle}/>
                    <Bar dataKey="aov" fill={C.gold} name="AOV (₹)" barSize={30}/>
                    <Line type="monotone" dataKey="aov" stroke={C.terracotta} strokeWidth={2} dot={{fill: C.terracotta, r: 4}} name="Trend"/>
                  </ComposedChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-3 sm:mb-4" style={{color: C.terracotta}}>
                What the data is saying
              </div>
              <p className="text-sm leading-relaxed mb-4 sm:mb-5" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
                {qcTab === "gmv"   && <>From <em>$0.1B in FY20</em> to $6.7B in 2024 — a <strong>67× jump in five years</strong>. Forecasters (Akoi, Mordor, Bain) project $40B+ by FY30. The category is compounding at ~40% annually, the fastest in Indian retail.</>}
                {qcTab === "share" && <>Three players control <strong>93%</strong>. Blinkit leads after its inventory-led pivot (IOCC status, 2025). Zepto is the capital-heavy underdog. Instamart rides Swiggy's super-app. BB Now trails — Amazon Now and Flipkart Minutes now entering.</>}
                {qcTab === "aov"   && <>AOV climbed from ₹250 in 2021 to ₹625 in 2025. This is category mix at work — iPhones, beauty bundles and gifting replaced ₹100 snack runs. <strong>Higher AOV = path to margin.</strong></>}
              </p>
              <div style={{borderTop: `1px solid ${C.rule}`, paddingTop: 14}}>
                <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2 sm:mb-3" style={{color: C.inkMuted}}>
                  What this means for D2C
                </div>
                <p className="text-xs leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted}}>
                  {qcTab === "gmv"   && "Early listings on quick commerce compound. Brands that claim shelf space now will own the impulse layer in 2030."}
                  {qcTab === "share" && "Three listings = near-full distribution. Start with Blinkit, add Zepto for Gen-Z reach, add Instamart for Swiggy cross-sell."}
                  {qcTab === "aov"   && "AOV rising means higher-ticket D2C works here. Premium skincare, BPC bundles, and gifting SKUs outperform single-snack plays."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Q-com player cards */}
        <div>
          <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-4 sm:mb-6" style={{color: C.inkMuted}}>
            The Players · Q-Commerce
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
            {quick.slice(0, 3).map((m) => <MarketplaceCard key={m.id} m={m}/>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {quick.slice(3).map((m) => <MarketplaceCard key={m.id} m={m} compact/>)}
          </div>
        </div>

        {/* Future of Q-Com editorial block */}
        <div className="mt-10 sm:mt-12 lg:mt-14 p-5 sm:p-7 lg:p-10" style={{background: C.paperAlt, borderLeft: `3px solid ${C.forest}`}}>
          <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8">
            <div className="col-span-12 lg:col-span-3">
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2 sm:mb-3" style={{color: C.forest}}>
                Future of Quick Commerce
              </div>
              <DisplayHeading size="md">What 2030 looks like.</DisplayHeading>
            </div>
            <div className="col-span-12 lg:col-span-9">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
                <div>
                  <FuturePoint num="01" label="Category Sprawl" color={C.terracotta}>
                    Expect electronics, beauty, pharma, pet, apparel and festive gifting to become native quick-commerce verticals. Grocery will still anchor, but it will be <em>30–40%</em> of GMV by 2030, not 80%.
                  </FuturePoint>
                  <FuturePoint num="02" label="Sub-10-Minute Baseline" color={C.terracotta}>
                    Blinkit has demonstrated sub-3-minute runs in select orders. Network densification + AI routing will make <em>7–10 minutes</em> the median by 2027 in the top 8 cities.
                  </FuturePoint>
                  <FuturePoint num="03" label="Tier 2/3 Push" color={C.terracotta} last>
                    Economics are hardest outside metros. The platforms solving Tier-2 unit economics (density + lower rent + lower CAC) will take the next leg of growth.
                  </FuturePoint>
                </div>
                <div>
                  <FuturePoint num="04" label="Consolidation" color={C.forest}>
                    Dunzo shut down. BigBasket's BB Now fights for scale. Mid-tier regional players won't survive. Expect <em>3 national + 1–2 regional</em> players to remain by 2028.
                  </FuturePoint>
                  <FuturePoint num="05" label="Profitability Reckoning" color={C.forest}>
                    Blinkit hit adj-EBITDA positive in Mar '24. Others are chasing. Expect private-label push, ad-tech layer, and higher-margin categories to carry profitability from 2026 onwards.
                  </FuturePoint>
                  <FuturePoint num="06" label="Big-Tech Re-Entry" color={C.forest} last>
                    Amazon Now + Flipkart Minutes will matter. They bring catalogue depth and buyer loyalty. The next 24 months are a street fight for dark-store locations.
                  </FuturePoint>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider thick/>

      {/* ─── 5.6 CHALLENGES MATRIX ───────────────────── */}
      <div className="mt-10 sm:mt-14 lg:mt-16 mb-10 sm:mb-14 lg:mb-16">
        <SectionHeader num="5.6" heading={<>What marketplaces<br/><em style={{fontWeight: 400}}>don't put in the pitch deck.</em></>} sub="8 structural drag forces" />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0"
          style={{borderTop: `2px solid ${C.ink}`, borderLeft: `1px solid ${C.rule}`}}
        >
          {D2C_CHALLENGES.map((c, i) => {
            const Ico = CHALLENGE_ICON_MAP[c.icon] || AlertCircle;
            return (
              <div key={i} className="p-4 sm:p-5 lg:p-6"
                style={{
                  borderRight: `1px solid ${C.rule}`,
                  borderBottom: `1px solid ${C.rule}`,
                  background: i % 2 === 0 ? C.paper : C.paperAlt,
                  minHeight: 180,
                }}>
                <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
                  <Ico size={18} color={C.terracotta}/>
                  <PillTag variant="ghost">{c.impact}</PillTag>
                </div>
                <div className="mb-2 sm:mb-3 text-base sm:text-lg" style={{fontFamily:"'Montserrat', sans-serif", fontWeight: 600, color: C.ink, letterSpacing:"-0.01em"}}>
                  {c.title}
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted}}>
                  {c.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── 5.7 CHANNEL PLAYBOOK ────────────────────── */}
      <div className="mb-10 sm:mb-14 lg:mb-16">
        <SectionHeader num="5.7" heading="Where each channel earns its seat." sub="5 channels · 5 jobs-to-be-done" />

        {/* Desktop: table. Mobile: stacked cards */}
        <div className="hidden lg:block" style={{borderTop: `2px solid ${C.ink}`, borderBottom: `2px solid ${C.ink}`}}>
          <div className="grid grid-cols-12 gap-4 py-3 px-5 font-mono text-[10px] tracking-[0.22em] uppercase" style={{color: C.inkMuted, borderBottom: `1px solid ${C.rule}`}}>
            <div className="col-span-3">Channel</div>
            <div className="col-span-4">Role</div>
            <div className="col-span-2">Margin band</div>
            <div className="col-span-3">Caveat</div>
          </div>
          {CHANNEL_PLAYBOOK.map((row, i) => (
            <div key={i} className="grid grid-cols-12 gap-4 py-5 px-5 items-center"
              style={{borderBottom: i < CHANNEL_PLAYBOOK.length - 1 ? `1px solid ${C.rule}` : "none"}}>
              <div className="col-span-3" style={{fontFamily:"'Montserrat', sans-serif", fontSize: 16, fontWeight: 600, color: C.ink, letterSpacing: "-0.01em"}}>
                {row.channel}
              </div>
              <div className="col-span-4 text-sm" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted}}>
                {row.role}
              </div>
              <div className="col-span-2">
                <MonoNum size="md" color={C.forest}>{row.margin}</MonoNum>
              </div>
              <div className="col-span-3 text-xs" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted, fontStyle:"italic"}}>
                {row.caveat}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:hidden space-y-3">
          {CHANNEL_PLAYBOOK.map((row, i) => (
            <div key={i} className="p-4 sm:p-5" style={{background: C.card, border: `1px solid ${C.rule}`}}>
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <div className="text-base sm:text-lg" style={{fontFamily:"'Montserrat', sans-serif", fontWeight: 600, color: C.ink, letterSpacing: "-0.01em"}}>
                  {row.channel}
                </div>
                <MonoNum size="md" color={C.forest}>{row.margin}</MonoNum>
              </div>
              <div className="text-sm mb-2" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted}}>
                {row.role}
              </div>
              <div className="pt-2 text-xs" style={{borderTop: `1px solid ${C.ruleLight}`, fontFamily:"'Poppins', sans-serif", color: C.inkMuted, fontStyle:"italic"}}>
                {row.caveat}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 5.8 STRATEGIC VERDICT ───────────────────── */}
      <div className="p-5 sm:p-7 lg:p-10 mt-8 sm:mt-10 lg:mt-12" style={{background: C.ink, color: C.paper}}>
        <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-2 sm:mb-3" style={{color: C.goldLight}}>
              Strategic Verdict
            </div>
            <div style={{color: C.paper}}>
              <div className="text-2xl sm:text-3xl lg:text-5xl leading-[1.05]" style={{fontFamily:"'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "-0.025em"}}>
                No single channel<br/>
                <em style={{fontWeight: 400, color: C.goldLight}}>is enough.</em>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <p className="text-sm sm:text-base leading-relaxed mb-4 sm:mb-5" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.paper}}>
              The Indian D2C brands that scale past <em>₹100 crore</em> run five plays simultaneously: an owned D2C site for brand &amp; LTV, Amazon + Flipkart for scale &amp; discovery, a category vertical (Myntra/Nykaa/AJIO) for authority, Meesho/Shopsy for value volume, and quick commerce for impulse &amp; habit formation. <em>Mamaearth, boAt, Sugar, Wakefit</em> — every ₹500 Cr+ brand runs this multi-channel chessboard.
            </p>
            <p className="text-sm sm:text-base leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.goldLight}}>
              The 2026–2030 window will see <em>commission compression</em> (Myntra's zero-commission model is the opening shot), quick-commerce expansion into premium categories, and the collapse of platform exclusivity. Build your channel mix with <em>no single platform {'>'}30% of revenue</em>. That's the rule.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

/* ─── Section header helper ────────────────────────── */
const SectionHeader = ({ num, heading, sub }) => (
  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
    <div>
      <SectionLabel num={num}>{sub?.split(" · ")[0] || ""}</SectionLabel>
      <div className="mt-2 sm:mt-3">
        <DisplayHeading size="md">{heading}</DisplayHeading>
      </div>
    </div>
    <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase" style={{color: C.inkMuted}}>
      {sub}
    </div>
  </div>
);

/* ─── Future-of-Q-com point ─────────────────────────── */
const FuturePoint = ({ num, label, color, children, last = false }) => (
  <div className={last ? "" : "mb-4 sm:mb-5 lg:mb-6"}>
    <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-1.5 sm:mb-2" style={{color}}>
      {num} · {label}
    </div>
    <p className="text-sm leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
      {children}
    </p>
  </div>
);

/* ─── Marketplace card ──────────────────────────────── */
const MarketplaceCard = ({ m, compact = false }) => (
  <div className="flex flex-col" style={{background: C.card, border: `1px solid ${C.rule}`, minHeight: compact ? 280 : 360}}>
    <div className="px-4 sm:px-5 py-3 sm:py-4 flex items-start justify-between gap-3" style={{borderBottom: `1px solid ${C.rule}`, background: C.paperAlt}}>
      <div className="min-w-0">
        <div className="leading-[1.1] truncate" style={{fontFamily:"'Montserrat', sans-serif", fontSize: compact ? 17 : 20, fontWeight: 600, color: C.ink, letterSpacing: "-0.02em"}}>
          {m.name}
        </div>
        <div className="font-mono text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1 truncate" style={{color: C.inkMuted}}>
          {m.parent} · Est. {m.founded}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-2" style={{borderBottom: `1px solid ${C.rule}`}}>
      <div className="px-3 sm:px-4 py-2.5 sm:py-3" style={{borderRight: `1px solid ${C.rule}`}}>
        <div className="font-mono text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-1" style={{color: C.inkMuted}}>
          {m.metric1.label}
        </div>
        <MonoNum size="md" color={C.terracotta}>{m.metric1.value}</MonoNum>
      </div>
      <div className="px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="font-mono text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-1" style={{color: C.inkMuted}}>
          {m.metric2.label}
        </div>
        <MonoNum size="md" color={C.forest}>{m.metric2.value}</MonoNum>
      </div>
    </div>

    <div className="px-4 sm:px-5 py-3 sm:py-4 flex-1 flex flex-col">
      {!compact && (
        <>
          <div className="font-mono text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-1" style={{color: C.forest}}>Strength</div>
          <p className="text-xs leading-relaxed mb-3" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
            {m.strength}
          </p>
          <div className="font-mono text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-1" style={{color: C.terracotta}}>Weakness</div>
          <p className="text-xs leading-relaxed mb-3" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
            {m.weakness}
          </p>
        </>
      )}
      {compact && (
        <p className="text-xs leading-relaxed mb-3" style={{fontFamily:"'Poppins', sans-serif", color: C.ink}}>
          <strong style={{color: C.forest}}>+ </strong>{m.strength}
        </p>
      )}

      <div className="mt-auto pt-3" style={{borderTop: `1px solid ${C.rule}`}}>
        <div className="flex items-center justify-between mb-2 gap-2">
          <div className="font-mono text-[9px] tracking-[0.15em] sm:tracking-[0.2em] uppercase" style={{color: C.inkMuted}}>Commission</div>
          <MonoNum size="sm" color={C.ink}>{m.commission}</MonoNum>
        </div>
        <p className="text-[11px] leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", color: C.inkMuted, fontStyle:"italic"}}>
          {m.insight}
        </p>
      </div>
    </div>
  </div>
);
