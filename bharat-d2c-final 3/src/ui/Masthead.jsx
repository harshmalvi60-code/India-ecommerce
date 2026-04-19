import { C } from "../design/tokens.js";

export const Masthead = () => (
  <header
    className="border-b"
    style={{background: C.paper, borderColor: C.ink, borderBottomWidth: 2}}
  >
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 sm:pt-8 sm:pb-6 lg:pt-10 lg:pb-8">
      {/* Top micro-bar */}
      <div className="flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase mb-4 sm:mb-6 lg:mb-8" style={{color: C.inkMuted}}>
        <span>Volume 01 · Issue 01</span>
        <span className="hidden xs:inline">The Indian D2C Briefing</span>
        <span>Est. 2026</span>
      </div>

      {/* Giant wordmark */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-6">
        <div>
          <div
            className="leading-none"
            style={{
              fontFamily:"'Montserrat', sans-serif",
              fontWeight: 500,
              letterSpacing: "-0.045em",
              color: C.ink,
              fontSize: "clamp(2.25rem, 10vw, 8rem)",
            }}
          >
            BHARAT<span style={{color: C.terracotta}}>·</span>D2C
          </div>
          <div
            className="mt-2 sm:mt-3"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(0.875rem, 2.2vw, 1.25rem)",
              fontStyle: "italic",
              fontWeight: 300,
              color: C.inkMuted,
              letterSpacing: "-0.01em",
            }}
          >
            भारत · directly to the consumer
          </div>
        </div>

        <div className="flex flex-col items-start lg:items-end lg:text-right">
          <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase mb-1.5" style={{color: C.inkMuted}}>
            A Research Workbench
          </div>
          <div
            className="max-w-[320px] lg:max-w-none leading-snug"
            style={{fontFamily:"'Montserrat', sans-serif", fontSize: "0.95rem", color: C.ink, fontStyle:"italic", fontWeight: 400}}
          >
            For founders deciding what to build,<br className="hidden sm:inline"/> who to build it for, and at what price.
          </div>
        </div>
      </div>
    </div>
  </header>
);
