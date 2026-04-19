# BHARAT·D2C

Market intelligence dashboard for Indian D2C founders. Six pages — Market Overview, Category Intel, Consumer Insights, Product Research Engine, Marketplaces, Case Studies — presented as an editorial-financial workbench.

## Stack

- **Vite 5** + **React 18** (SPA)
- **Tailwind CSS v3** with custom `xs / sm / md / lg / xl / 2xl` breakpoints
- **Recharts** + **Lucide icons**
- Google Fonts: **Montserrat** SemiBold (headings), **Poppins** (body), **JetBrains Mono** (figures)
- All-orange chart palette — tonal range from burnt deep to peach-light

## Folder structure

```
bharat-d2c/
├── index.html              · Meta + OG tags, font preconnect/preload
├── package.json
├── vite.config.js          · React plugin + terser + manual chunk splitting
├── tailwind.config.js      · Custom breakpoints + font families
├── postcss.config.js
├── vercel.json             · SPA rewrite + asset cache headers
└── src/
    ├── main.jsx            · React root
    ├── App.jsx             · Router with React.lazy per-page code splitting
    ├── index.css           · Tailwind + CSS variables + paper texture
    ├── design/
    │   └── tokens.js       · Color palette (single source of truth)
    ├── ui/
    │   ├── primitives.jsx  · SectionLabel, DisplayHeading, MonoNum, Card, Divider, PillTag, BarSplit
    │   ├── chart-theme.js  · Tooltip styles shared across all charts
    │   ├── Masthead.jsx    · Responsive editorial header
    │   ├── Nav.jsx         · Horizontal scroll on mobile, sticky on desktop
    │   └── Footer.jsx
    ├── data/
    │   ├── market.js       · D2C_MARKET + HERO_STATS
    │   ├── categories.js   · 11 categories × market size/CAGR/competition
    │   ├── products.js     · 30 products × opportunity scoring
    │   ├── consumer.js     · Tier/age/income/behaviour/channel mix
    │   ├── marketplaces.js · 18 players + quick-commerce + challenges
    │   └── cases.js        · 10 D2C case studies
    └── pages/
        ├── Overview.jsx
        ├── Categories.jsx
        ├── Consumer.jsx
        ├── Research.jsx
        ├── Marketplaces.jsx
        └── Cases.jsx
```

## Responsive design

- Mobile-first Tailwind classes with `sm:` `md:` `lg:` prefixes throughout
- Editorial grids (`grid-cols-12`) collapse to `col-span-12` on mobile, spread on `lg:`
- Multi-column card grids: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3/4`
- Charts use percentage-based sizing inside responsive containers with stepped heights (`h-64 sm:h-72 lg:h-80`)
- Nav scrolls horizontally on mobile with short labels, full labels on `sm:`
- Display type uses `clamp()` in the masthead for fluid scaling
- Research page on mobile toggles between list + detail views; lg+ shows both

## Performance

- `manualChunks` in `vite.config.js` splits `react-vendor`, `charts-vendor`, `icons-vendor`
- `React.lazy` + `Suspense` code-split each page into its own chunk
- Terser minification enabled for production
- Font preload + preconnect for faster first paint
- `immutable` cache headers for hashed asset bundles via `vercel.json`

## Local development

```bash
npm install
npm run dev          # localhost:5173
```

## Production build

```bash
npm run build        # output: dist/
npm run preview      # localhost:4173
```

## Deploy to Vercel

**Option 1 — CLI**

```bash
npm install -g vercel
vercel
```

**Option 2 — GitHub + Vercel dashboard**

1. Push the folder to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import the repo
3. Vercel auto-detects Vite. Framework preset: `Vite`. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. The included `vercel.json` handles SPA routing and asset caching.

## Data sourcing

Figures are drawn from **IBEF**, **Bain-Flipkart**, **RedSeer**, **Coherent Market Insights**, **GoKwik**, **Goldman Sachs**, **TechCrunch**, **Inc42**, **India Briefing**, **MediaNama**, **Akoi**, **DemandSage**, and company filings. Projections past 2024 are visually flagged (dashed reference lines). See the Case Studies colophon for the full methodology + opportunity-score weighting.
