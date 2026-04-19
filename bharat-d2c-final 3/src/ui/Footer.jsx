import { C } from "../design/tokens.js";

export const Footer = () => (
  <footer
    className="mt-10 sm:mt-16"
    style={{borderTop: `2px solid ${C.ink}`, background: C.paperAlt}}
  >
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div style={{fontFamily:"'Montserrat', sans-serif", fontSize: "1rem", color: C.ink, fontWeight: 600, letterSpacing:"-0.02em"}}>
        BHARAT<span style={{color: C.terracotta}}>·</span>D2C
      </div>
      <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.22em] sm:tracking-[0.25em] uppercase" style={{color: C.inkMuted}}>
        For Indian Founders · {new Date().getFullYear()} · End of brief
      </div>
    </div>
  </footer>
);
