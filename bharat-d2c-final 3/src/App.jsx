import { useMemo, useState } from "react";
import { Brain, ShieldCheck, Smartphone, ShoppingCart, Sparkles, ArrowRight, CheckCircle2, Lock } from "lucide-react";

const ANALYSIS_STEPS = [
  "Analyzing trust signals",
  "Studying customer psychology",
  "Reviewing mobile UX",
  "Evaluating conversion flow",
  "Generating AI recommendations",
];

const PLANS = [
  { name: "Free", price: "$0", detail: "1 audit/day, preview insights", features: ["Snapshot scores", "Homepage hints", "Email support"] },
  { name: "Pro", price: "$49", detail: "Full CRO intelligence", features: ["Unlimited audits", "PDF reports", "Audit history", "AI rewrite suggestions"] },
  { name: "Growth", price: "$149", detail: "For scaling D2C teams", features: ["Team seats", "Weekly monitoring", "Competitor tracking", "Priority support"] },
];

function scoreFromUrl(url) {
  const seed = [...url].reduce((a, c) => a + c.charCodeAt(0), 0) || 300;
  const jitter = (n) => 55 + ((seed * n) % 40);
  return {
    overall: jitter(3),
    trust: jitter(5),
    ux: jitter(7),
    psychology: jitter(11),
    product: jitter(13),
    mobile: jitter(17),
  };
}

const sectionClass = "rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl";

export default function App() {
  const [url, setUrl] = useState("");
  const [running, setRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const scores = useMemo(() => scoreFromUrl(url), [url]);

  const runAnalysis = () => {
    if (!url) return;
    setDone(false);
    setRunning(true);
    setStepIndex(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i >= ANALYSIS_STEPS.length) {
        clearInterval(timer);
        setRunning(false);
        setDone(true);
      } else setStepIndex(i);
    }, 1100);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl p-4 sm:p-8 space-y-8">
        <header className={`${sectionClass} p-8 md:p-14 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-cyan-400/10 to-fuchsia-500/20" />
          <div className="relative z-10">
            <p className="text-xs tracking-[0.28em] uppercase text-cyan-200/80">Convert IQ</p>
            <h1 className="text-4xl md:text-6xl font-semibold mt-3 leading-tight">AI Conversion Intelligence for E-commerce Brands.</h1>
            <p className="mt-4 max-w-2xl text-slate-300">Analyze Shopify, WooCommerce, and custom storefronts with CRO + UX + psychology intelligence in one premium audit workflow.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://yourstore.com" className="flex-1 rounded-2xl border border-white/20 bg-slate-900/80 p-4 outline-none focus:border-cyan-300" />
              <button onClick={runAnalysis} className="rounded-2xl px-6 py-4 bg-cyan-400 text-slate-900 font-semibold hover:bg-cyan-300 transition inline-flex items-center justify-center gap-2">Analyze Website <ArrowRight size={18} /></button>
            </div>
          </div>
        </header>

        <section className={`${sectionClass} p-6`}>
          <h2 className="text-xl font-semibold mb-4">Analysis Engine</h2>
          {!running && !done && <p className="text-slate-300">Start analysis to get trust, UX, psychology, copywriting, product page, and funnel diagnostics.</p>}
          {running && (
            <div className="flex items-center gap-3 text-cyan-200 animate-pulse">
              <Sparkles className="animate-pulse" />
              <span>{ANALYSIS_STEPS[stepIndex]}</span>
            </div>
          )}
          {done && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-300"><CheckCircle2 size={18} /> Analysis complete.</div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ScoreCard title="Overall Conversion" value={scores.overall} icon={<Brain size={16} />} />
                <ScoreCard title="Trust" value={scores.trust} icon={<ShieldCheck size={16} />} />
                <ScoreCard title="UX" value={scores.ux} icon={<Sparkles size={16} />} />
                <ScoreCard title="Psychology" value={scores.psychology} icon={<Brain size={16} />} />
                <ScoreCard title="Product Page" value={scores.product} icon={<ShoppingCart size={16} />} />
                <ScoreCard title="Mobile Experience" value={scores.mobile} icon={<Smartphone size={16} />} />
              </div>
              <div className="rounded-2xl border border-cyan-200/30 bg-cyan-400/10 p-4 text-sm text-cyan-100">Preview Insight: Improve above-the-fold trust by showing COD, returns, shipping ETA and social proof near primary CTA.</div>
              <button onClick={() => setShowAuth(true)} className="rounded-xl px-4 py-3 bg-white/10 hover:bg-white/20 inline-flex items-center gap-2"><Lock size={16} /> Unlock full report + PDF + dashboard</button>
            </div>
          )}
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`${sectionClass} p-6`}>
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="text-3xl font-bold mt-2">{plan.price}<span className="text-sm font-normal text-slate-400">/mo</span></p>
              <p className="text-slate-300 mt-2">{plan.detail}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">{plan.features.map((f) => <li key={f}>• {f}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className={`${sectionClass} p-6`}>
          <h2 className="text-2xl font-semibold">Dashboard Preview</h2>
          <p className="text-slate-300 mt-2">Track audit history, compare score trends, re-run analysis, and download investor-ready PDF conversion reports.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 text-sm">
            {["Previous Audits", "Score Timeline", "Report Library", "Competitor Monitor"].map((card) => (
              <div key={card} className="rounded-xl border border-white/15 bg-slate-900/60 p-4">{card}</div>
            ))}
          </div>
        </section>
      </div>

      {showAuth && (
        <div className="fixed inset-0 bg-black/65 grid place-items-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-slate-900 p-6 space-y-4">
            <h3 className="text-xl font-semibold">Create your Convert IQ account</h3>
            <input className="w-full rounded-xl bg-slate-800 border border-white/15 p-3" placeholder="Email" />
            <input className="w-full rounded-xl bg-slate-800 border border-white/15 p-3" placeholder="Password" type="password" />
            <div className="grid grid-cols-2 gap-2">
              <button className="rounded-xl bg-cyan-400 text-slate-900 py-2 font-semibold">Sign up</button>
              <button className="rounded-xl bg-white/10 py-2">Google</button>
            </div>
            <button onClick={() => setShowAuth(false)} className="text-slate-400 text-sm">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-slate-900/70 p-4">
      <p className="text-sm text-slate-300 flex items-center gap-2">{icon}{title}</p>
      <p className="text-3xl font-bold mt-3">{value}<span className="text-base text-slate-400">/100</span></p>
      <div className="h-2 rounded-full bg-white/10 mt-3 overflow-hidden"><div className="h-full bg-gradient-to-r from-cyan-300 to-indigo-400" style={{ width: `${value}%` }} /></div>
    </div>
  );
}
