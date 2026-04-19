/* ═══════════════════════════════════════════════════════════════
   DESIGN TOKENS — Bharat·D2C all-orange palette
   ───────────────────────────────────────────────────────────────
   Variable names are kept (terracotta, forest, gold, positive) so
   existing component code continues to work — but every accent now
   resolves to an orange shade. Charts, callouts, accents and
   highlight characters are all warm orange tones.
   ═══════════════════════════════════════════════════════════════ */

export const C = {
  // ─── Surfaces (warm paper) ─────────────────────────
  paper:          "#F1ECE1",
  paperAlt:       "#E9E3D6",
  card:           "#F9F5EB",

  // ─── Text inks (warm neutrals — for legibility) ────
  ink:            "#1A1612",
  inkMuted:       "#5C554C",
  inkFaint:       "#8C8578",
  rule:           "#D9D0BE",
  ruleLight:      "#E3DCCB",

  // ─── ALL-ORANGE accent palette ────────────────────
  // Tonal range from darkest burnt to lightest peach.
  // Used for chart series, callouts, and accent characters.
  terracottaDeep: "#7A1F0C",   // darkest burnt orange
  terracotta:     "#B8321A",   // primary deep orange
  positive:       "#C44818",   // burnt mid-orange (was forest green)
  forest:         "#DC5A1F",   // mid orange (was green) — chart series #2
  gold:           "#E8752E",   // bright orange (was tan) — chart series #3
  goldLight:      "#F4A569",   // peachy light orange — chart series #4
  negative:       "#B8321A",   // alias for terracotta
};
