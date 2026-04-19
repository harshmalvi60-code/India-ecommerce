import { C } from "../design/tokens.js";

const NAV_ITEMS = [
  { id: "overview",     label: "Market Overview",   short: "Overview",     num: "01" },
  { id: "categories",   label: "Category Intel",    short: "Categories",   num: "02" },
  { id: "consumer",     label: "Consumer Insights", short: "Consumer",     num: "03" },
  { id: "research",     label: "Product Research",  short: "Research",     num: "04" },
  { id: "marketplaces", label: "Marketplaces",      short: "Marketplaces", num: "05" },
  { id: "cases",        label: "Case Studies",      short: "Cases",        num: "06" },
];

export const Nav = ({ page, setPage }) => (
  <nav
    className="sticky top-0 z-40 border-b"
    style={{background: C.paper, borderColor: C.ink}}
  >
    <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <div className="flex overflow-x-auto no-scrollbar -mx-1 flex-1 min-w-0">
        {NAV_ITEMS.map((it) => {
          const active = page === it.id;
          return (
            <button
              key={it.id}
              onClick={() => {
                setPage(it.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-3 sm:px-4 lg:px-5 py-3 sm:py-4 flex items-baseline gap-1.5 sm:gap-2 smooth shrink-0 mx-1"
              style={{
                borderBottom: active ? `2px solid ${C.terracotta}` : "2px solid transparent",
                color: active ? C.ink : C.inkMuted,
                marginBottom: -1,
              }}
            >
              <span
                className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em]"
                style={{color: active ? C.terracotta : C.inkFaint}}
              >
                {it.num}
              </span>
              <span
                className="text-[13px] sm:text-sm whitespace-nowrap"
                style={{fontFamily:"'Poppins', sans-serif", fontWeight: active ? 600 : 400}}
              >
                <span className="sm:hidden">{it.short}</span>
                <span className="hidden sm:inline">{it.label}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="hidden lg:block shrink-0 pl-6 font-mono text-[10px] tracking-[0.22em] uppercase" style={{color: C.inkMuted}}>
        Est. 2026
      </div>
    </div>
  </nav>
);
