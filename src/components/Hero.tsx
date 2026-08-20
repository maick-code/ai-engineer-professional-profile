import { useEffect, useState } from "react";
import NeuralCanvas from "./NeuralCanvas";
import { heroStats, marqueeItems, profile } from "../data/content";
import { ArrowIcon, GithubIcon, PinIcon, SparkIcon } from "./Icons";

const ROLES = [
  "Ingénieur Intelligence Artificielle",
  "Machine Learning Engineer",
  "Intégrateur de modèles & APIs IA",
  "Ingénieur MLOps & Déploiement",
];

function Typer() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = ROLES[i % ROLES.length];
    const done = text === full;
    const empty = text === "";
    let delay = del ? 34 : 62;
    if (done && !del) delay = 1900;
    if (empty && del) delay = 220;

    const t = setTimeout(() => {
      if (done && !del) return setDel(true);
      if (empty && del) {
        setDel(false);
        setI((v) => v + 1);
        return;
      }
      setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="font-mono text-emerald-300">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-emerald-300 align-middle animate-pulse-dot" />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="absolute inset-0 -z-10">
        <NeuralCanvas className="absolute inset-0 h-full w-full opacity-70" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-60 [mask-image:radial-gradient(ellipse_at_50%_35%,black,transparent_72%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-18%] -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-[130px]" />
      <div className="pointer-events-none absolute right-[-12%] top-[35%] -z-10 h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 -z-10 h-52 bg-gradient-to-t from-ink-950 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="reveal inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] py-1.5 pl-2 pr-4 backdrop-blur">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-300" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-200/90">
                Disponible · Ingénieur IA / ML
              </span>
            </div>

            <h1 className="reveal mt-6 font-display text-[clamp(2.6rem,7.4vw,5.2rem)] font-bold leading-[0.95] tracking-tight text-white">
              Maick Dane
              <br />
              <span className="text-gradient">Nkou</span>
            </h1>

            <p className="reveal mt-5 min-h-[1.7em] text-lg text-slate-300 sm:text-xl">
              <Typer />
            </p>

            <p className="reveal mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-base">
              Je conçois des solutions d'intelligence artificielle{" "}
              <span className="text-slate-200">de bout en bout</span> : acquisition et préparation des données,
              sélection et entraînement des modèles, évaluation, intégration via API et déploiement conteneurisé
              en production.
            </p>

            <div className="reveal mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projets"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-3 text-sm font-semibold text-ink-950 shadow-[0_16px_40px_-16px_rgba(52,211,153,0.9)] transition hover:brightness-110"
              >
                Voir les projets IA
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-400/40 hover:bg-emerald-400/10"
              >
                <GithubIcon className="h-4 w-4" />
                {profile.githubLabel}
              </a>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/8 px-4 py-3 text-sm text-slate-400">
                <PinIcon className="h-4 w-4 text-emerald-300/80" />
                {profile.location}
              </span>
            </div>

            <div className="reveal mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {heroStats.map((s) => (
                <div
                  key={s.label}
                  className="glass rounded-xl p-3.5 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.05]"
                >
                  <div className="font-display text-base font-semibold text-white sm:text-lg">{s.value}</div>
                  <div className="mt-1 text-[11px] leading-snug text-slate-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal / model card */}
          <div className="reveal relative">
            <div className="animate-float-slow">
              <div className="glass overflow-hidden rounded-2xl shadow-[0_40px_90px_-40px_rgba(16,185,129,0.5)]">
                <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.03] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 font-mono text-[11px] text-slate-500">forecast_pipeline.py</span>
                  <span className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    <SparkIcon className="h-3 w-3" /> running
                  </span>
                </div>
                <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-relaxed text-slate-300 sm:text-xs">
                  <code>
                    <span className="text-violet-300">from</span> prophet <span className="text-violet-300">import</span> Prophet{"\n"}
                    <span className="text-violet-300">import</span> pandas <span className="text-violet-300">as</span> pd{"\n"}
                    {"\n"}
                    df = load_energy_data(days_back=<span className="text-amber-300">90</span>){"\n"}
                    df = add_weather_regressors(df){"\n"}
                    {"\n"}
                    model = Prophet(interval_width=<span className="text-amber-300">0.95</span>){"\n"}
                    model.add_regressor(<span className="text-emerald-300">"temperature"</span>){"\n"}
                    model.add_regressor(<span className="text-emerald-300">"humidity"</span>){"\n"}
                    model.fit(df){"\n"}
                    {"\n"}
                    future = model.make_future_dataframe({"\n"}
                    {"    "}periods=<span className="text-amber-300">24</span> * <span className="text-amber-300">30</span>, freq=<span className="text-emerald-300">"H"</span>{"\n"}
                    ){"\n"}
                    forecast = model.predict(future){"\n"}
                    <span className="text-slate-500"># → served via Flask REST API</span>
                  </code>
                </pre>
                <div className="grid grid-cols-4 divide-x divide-white/8 border-t border-white/8 bg-white/[0.02] text-center">
                  {["MAE", "RMSE", "MAPE", "R²"].map((m) => (
                    <div key={m} className="px-2 py-3">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{m}</div>
                      <div className="mt-1 font-display text-xs font-semibold text-emerald-300">évalué</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass absolute -bottom-6 -left-4 hidden rounded-xl px-4 py-3 sm:block">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Stack IA</div>
              <div className="mt-1 font-display text-sm font-semibold text-white">Prophet · Gemini · Flask</div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-white/6 bg-white/[0.015] py-3.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="flex shrink-0 items-center gap-8">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">{item}</span>
              <span className="h-1 w-1 rounded-full bg-emerald-400/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
