import { C } from "../design/tokens.js";

/* ═══════════════════════════════════════════════════════════════
   UI PRIMITIVES — Bharat·D2C
   All primitives scale gracefully from mobile → desktop.
   ═══════════════════════════════════════════════════════════════ */

export const SectionLabel = ({ num, children }) => (
  <div className="flex items-baseline gap-2 sm:gap-3">
    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em]" style={{color: C.terracotta}}>
      {num}
    </span>
    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase" style={{color: C.inkMuted}}>
      {children}
    </span>
  </div>
);

export const DisplayHeading = ({ children, size = "xl" }) => {
  // Responsive: smaller on mobile, dramatic on desktop.
  const sizeClass = {
    xl: "text-[2rem] leading-[1.05] sm:text-5xl lg:text-7xl",
    lg: "text-[1.75rem] leading-[1.05] sm:text-4xl lg:text-6xl",
    md: "text-2xl leading-[1.1] sm:text-3xl lg:text-4xl",
  }[size];
  return (
    <h1 className={sizeClass} style={{fontFamily:"'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "-0.025em", color: C.ink}}>
      {children}
    </h1>
  );
};

export const MonoNum = ({ children, size = "md", color }) => {
  const sizeClass = {
    xl: "text-[1.75rem] sm:text-3xl lg:text-4xl",
    lg: "text-xl sm:text-2xl lg:text-3xl",
    md: "text-base sm:text-lg lg:text-xl",
    sm: "text-xs sm:text-sm",
  }[size];
  return (
    <span className={`font-mono ${sizeClass}`} style={{fontWeight: 500, color: color || C.ink, letterSpacing: "-0.02em"}}>
      {children}
    </span>
  );
};

export const Card = ({ children, className = "", pad = "p-4 sm:p-5 lg:p-6" }) => (
  <div className={`${pad} ${className}`} style={{background: C.card, border: `1px solid ${C.rule}`}}>
    {children}
  </div>
);

export const Divider = ({ thick = false }) => (
  <div style={{borderTop: thick ? `2px solid ${C.ink}` : `1px solid ${C.rule}`}} />
);

export const PillTag = ({ children, variant = "default" }) => {
  const palette = {
    default:  { bg:"transparent", color:C.ink,        border:C.ink },
    high:     { bg:C.terracotta,  color:C.paper,      border:C.terracotta },
    medium:   { bg:C.gold,        color:C.ink,        border:C.gold },
    low:      { bg:C.forest,      color:C.paper,      border:C.forest },
    positive: { bg:"transparent", color:C.positive,   border:C.positive },
    ghost:    { bg:"transparent", color:C.inkMuted,   border:C.rule },
  }[variant] || {};
  return (
    <span
      className="font-mono text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase px-2 py-1 whitespace-nowrap"
      style={{background: palette.bg, color: palette.color, border: `1px solid ${palette.border}`, borderRadius: 2}}
    >
      {children}
    </span>
  );
};

export const BarSplit = ({ label, value, color }) => (
  <div>
    <div className="flex justify-between items-baseline mb-1">
      <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.15em] uppercase" style={{color: C.inkMuted}}>{label}</span>
      <span className="font-mono text-[10px] sm:text-[11px]" style={{color: C.ink}}>{value}</span>
    </div>
    <div className="h-1.5" style={{background: "#E3DCCB"}}>
      <div style={{width: `${value}%`, height: "100%", background: color, transition: "width .4s ease"}}/>
    </div>
  </div>
);

export const Container = ({ children, className = "" }) => (
  <div className={`max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
);
