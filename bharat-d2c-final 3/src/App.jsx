import { useState, Suspense, lazy } from "react";
import { Masthead } from "./ui/Masthead.jsx";
import { Nav } from "./ui/Nav.jsx";
import { Footer } from "./ui/Footer.jsx";
import { C } from "./design/tokens.js";

/* Lazy-load pages for code splitting. Each page becomes its own chunk. */
const Overview     = lazy(() => import("./pages/Overview.jsx"));
const Categories   = lazy(() => import("./pages/Categories.jsx"));
const Consumer     = lazy(() => import("./pages/Consumer.jsx"));
const Research     = lazy(() => import("./pages/Research.jsx"));
const Marketplaces = lazy(() => import("./pages/Marketplaces.jsx"));
const Cases        = lazy(() => import("./pages/Cases.jsx"));

const PageFallback = () => (
  <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 flex items-center justify-center">
    <div className="text-center">
      <div
        className="font-mono text-[10px] tracking-[0.25em] uppercase mb-3"
        style={{color: C.inkMuted}}
      >
        Loading
      </div>
      <div
        style={{fontFamily:"'Poppins', sans-serif", fontStyle:"italic", color: C.inkMuted, fontSize: "1.05rem"}}
      >
        composing the brief…
      </div>
    </div>
  </div>
);

export default function App() {
  const [page, setPage] = useState("overview");

  return (
    <div style={{background: C.paper, color: C.ink, minHeight: "100vh", fontFamily:"'Poppins', sans-serif"}}>
      <div className="paper-texture relative z-[1]">
        <Masthead/>
        <Nav page={page} setPage={setPage}/>

        <main>
          <Suspense fallback={<PageFallback/>}>
            {page === "overview"     && <Overview/>}
            {page === "categories"   && <Categories/>}
            {page === "consumer"     && <Consumer/>}
            {page === "research"     && <Research/>}
            {page === "marketplaces" && <Marketplaces/>}
            {page === "cases"        && <Cases/>}
          </Suspense>
        </main>

        <Footer/>
      </div>
    </div>
  );
}
