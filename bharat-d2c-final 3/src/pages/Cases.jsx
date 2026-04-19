import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { C } from "../design/tokens.js";
import { CASE_STUDIES } from "../data/cases.js";
import { CATEGORIES } from "../data/categories.js";
import { SectionLabel, DisplayHeading, MonoNum } from "../ui/primitives.jsx";

export default function Cases() {
  const [expanded, setExpanded] = useState(CASE_STUDIES[0].id);

  return (
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
      {/* Lede */}
      <div className="mb-8 sm:mb-10">
        <SectionLabel num="06">Case Studies</SectionLabel>
        <div className="mt-4 sm:mt-5">
          <DisplayHeading size="xl">
            Ten playbooks. Each one a <em style={{color: C.terracotta, fontWeight: 340}}>real Indian D2C brand.</em> Each one a lesson.
          </DisplayHeading>
        </div>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base max-w-3xl" style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", color: C.inkMuted, fontWeight: 400}}>
          Public data — annual filings, media reports, DRHPs. CAC, AOV and repeat estimates are industry-modelled where company filings don't disclose.
        </p>
      </div>

      {/* Accordion */}
      <div className="space-y-0" style={{border: `1px solid ${C.rule}`}}>
        {CASE_STUDIES.map((c, i) => {
          const isOpen = expanded === c.id;
          const cat = CATEGORIES.find((x) => x.id === c.category);
          return (
            <div
              key={c.id}
              style={{background: C.card, borderBottom: i < CASE_STUDIES.length - 1 ? `1px solid ${C.rule}` : "none"}}
            >
              <button
                onClick={() => setExpanded(isOpen ? null : c.id)}
                className="w-full text-left p-4 sm:p-5 lg:p-6 flex items-start sm:items-center justify-between gap-3"
              >
                {/* Summary row: stacks on mobile, spreads on lg */}
                <div className="flex-1 min-w-0 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-8">
                  <div className="flex items-center gap-4">
                    <div className="shrink-0 w-8 lg:w-10 font-mono text-[10px] tracking-[0.2em] sm:tracking-[0.22em]" style={{color: C.inkFaint}}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 lg:w-56">
                      <div className="text-lg sm:text-xl lg:text-2xl truncate" style={{fontFamily:"'Montserrat', sans-serif", fontWeight: 600, color: C.ink, letterSpacing:"-0.01em"}}>
                        {c.name}
                      </div>
                      <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.15em] uppercase mt-0.5 sm:mt-1 truncate" style={{color: C.inkMuted}}>
                        {c.parent} · Est. {c.founded}
                      </div>
                    </div>
                  </div>

                  {/* Metric strip — inline on lg, grid on mobile */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:contents ml-12 lg:ml-0">
                    <div className="lg:w-32">
                      <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase" style={{color: C.inkMuted}}>Revenue FY24</div>
                      <MonoNum size="md">₹{c.revenueFY24} Cr</MonoNum>
                    </div>
                    <div className="lg:w-32">
                      <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase" style={{color: C.inkMuted}}>Category</div>
                      <div className="text-xs sm:text-sm mt-0.5" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 500, color: C.ink}}>
                        {cat?.short}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase" style={{color: C.inkMuted}}>Valuation</div>
                      <div className="text-xs sm:text-sm mt-0.5" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 500, color: C.ink}}>
                        {c.valuation}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 pt-1 sm:pt-0" style={{transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .2s"}}>
                  <ChevronDown size={20} style={{color: C.ink}}/>
                </div>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 lg:px-6 pb-6 sm:pb-7 lg:pb-8 pt-2" style={{borderTop: `1px solid ${C.ruleLight}`}}>
                  <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8 pt-5 sm:pt-6">
                    <div className="col-span-12 lg:col-span-7">
                      <SectionLabel num="PLAY">The Playbook</SectionLabel>
                      <p className="text-base sm:text-lg leading-snug mt-2" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 600, color: C.ink}}>
                        {c.playbook}
                      </p>

                      <div className="mt-5 sm:mt-6 pt-5 sm:pt-6" style={{borderTop: `1px solid ${C.rule}`}}>
                        <SectionLabel num="LESSON">Founder Takeaway</SectionLabel>
                        <div className="text-lg sm:text-xl leading-snug mt-2" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 600, color: C.ink, fontStyle:"italic"}}>
                          "{c.lesson}"
                        </div>
                      </div>

                      <div className="mt-5 sm:mt-6 font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase" style={{color: C.inkMuted}}>
                        Founders · <span style={{color: C.ink}}>{c.founders}</span> · Stage · <span style={{color: C.ink}}>{c.stage}</span>
                      </div>
                    </div>

                    <div className="col-span-12 lg:col-span-5">
                      <SectionLabel num="UNIT">Est. Unit Economics</SectionLabel>
                      <div className="grid grid-cols-2 gap-0 mt-3" style={{border: `1px solid ${C.rule}`}}>
                        {Object.entries(c.metric).map(([k, v], idx) => (
                          <div key={k} className="p-3 sm:p-4"
                            style={{
                              background: C.paperAlt,
                              borderRight: idx % 2 === 0 ? `1px solid ${C.rule}` : "none",
                              borderBottom: idx < 2 ? `1px solid ${C.rule}` : "none",
                            }}>
                            <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-1" style={{color: C.inkMuted}}>
                              {k === "cac" ? "Est. CAC" : k === "aov" ? "Est. AOV" : k === "repeat" ? "Repeat Rate" : "Margin"}
                            </div>
                            <MonoNum size="md">{v}</MonoNum>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 sm:mt-4 p-3 sm:p-4" style={{background: C.ink, color: C.paper}}>
                        <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mb-1" style={{color: C.goldLight}}>
                          Revenue Trajectory
                        </div>
                        <div className="flex items-baseline gap-2 sm:gap-3 mt-1 flex-wrap">
                          <MonoNum size="md" color={C.paper}>₹{c.revenueFY23} Cr</MonoNum>
                          <span style={{color: C.goldLight}}>→</span>
                          <MonoNum size="md" color={C.paper}>₹{c.revenueFY24} Cr</MonoNum>
                          <span className="font-mono text-[10px] sm:text-[11px] ml-auto"
                            style={{color: c.revenueFY24 > c.revenueFY23 ? "#F4A569" : "#7A1F0C"}}>
                            {c.revenueFY24 > c.revenueFY23 ? "▲" : "▼"} {Math.abs(Math.round(((c.revenueFY24 - c.revenueFY23) / c.revenueFY23) * 100))}%
                          </span>
                        </div>
                        <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.15em] mt-1" style={{color: C.goldLight}}>
                          FY23 → FY24
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Colophon */}
      <div className="mt-10 sm:mt-14 lg:mt-16 pt-6 sm:pt-8 lg:pt-10" style={{borderTop: `2px solid ${C.ink}`}}>
        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          <div className="col-span-12 lg:col-span-3">
            <SectionLabel num="FIN">Colophon</SectionLabel>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <p className="text-xs sm:text-sm leading-relaxed" style={{fontFamily:"'Poppins', sans-serif", fontWeight: 400, color: C.inkMuted}}>
              Bharat·D2C is a founder-facing research workbench. Data compiled from IBEF, RedSeer, Inc42, Bain & Co., ANAROCK, Coherent Market Insights, Statista, Horizon Databook, GoKwik, annual company filings and media reports. Projections beyond 2024 are modelled and flagged accordingly. Unit-economics for private companies are industry-benchmarked estimates where filings do not disclose — founders should treat them as directional, not definitive.
            </p>
            <div className="mt-4 sm:mt-6 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.22em] uppercase leading-relaxed" style={{color: C.inkFaint}}>
              Methodology · CAGR calculated on size 2024 to size 2030. Opportunity score is a weighted composite of market size (15%), growth rate (25%), margin (15%), repeat potential (15%), inverse competition (15%), demand-supply gap (15%). Values 0–100. Score ≥ 85 = exceptional, ≥ 70 = strong, ≥ 55 = viable.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
