import { useState } from "react";
import Section, { SectionHeading } from "./Section";
import { skillGroups } from "../data/content";
import { Icon } from "./Icons";
import { cn } from "../utils/cn";

export default function Skills() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const active = skillGroups.find((g) => g.id === activeId) ?? skillGroups[0];

  return (
    <Section id="competences" className="border-t border-white/6">
      <div className="pointer-events-none absolute right-[-8%] top-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-500/8 blur-[120px]" />

      <SectionHeading
        eyebrow="Compétences clés"
        title="Une stack qui couvre"
        accent="tout le cycle de vie IA"
        description="Six domaines complémentaires — du cadrage scientifique du modèle jusqu'à sa mise en production conteneurisée."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Selector */}
        <div className="reveal flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {skillGroups.map((g, i) => {
            const isActive = g.id === activeId;
            return (
              <button
                key={g.id}
                onMouseEnter={() => setActiveId(g.id)}
                onClick={() => setActiveId(g.id)}
                className={cn(
                  "group relative flex min-w-[230px] items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 lg:min-w-0",
                  isActive
                    ? "border-emerald-400/35 bg-emerald-400/[0.07]"
                    : "border-white/8 bg-white/[0.02] hover:border-white/16 hover:bg-white/[0.04]",
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-ink-950 transition",
                    g.accent,
                    !isActive && "opacity-60 grayscale group-hover:opacity-90 group-hover:grayscale-0",
                  )}
                >
                  <Icon name={g.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "block truncate text-[13px] font-medium leading-tight",
                      isActive ? "text-white" : "text-slate-300",
                    )}
                  >
                    {g.title}
                  </span>
                </span>
                {isActive && (
                  <span className="absolute inset-y-2 -left-px w-0.5 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div className="reveal">
          <div className="glass relative h-full overflow-hidden rounded-2xl p-6 sm:p-8">
            <div
              className={cn(
                "pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br opacity-20 blur-3xl transition-all duration-700",
                active.accent,
              )}
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{active.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">{active.blurb}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {active.skills.length} compétences
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {active.skills.map((s, idx) => (
                <span
                  key={s}
                  style={{ animationDelay: `${idx * 25}ms` }}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2 text-[13px] text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-400/[0.08] hover:text-white"
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full bg-gradient-to-br transition-transform group-hover:scale-150",
                      active.accent,
                    )}
                  />
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border-t border-white/8 pt-6 sm:grid-cols-3">
              {[
                { k: "Langage principal", v: "Python" },
                { k: "Frameworks ML", v: "Prophet · TF · Torch" },
                { k: "Livraison", v: "Docker · Flask · REST" },
              ].map((b) => (
                <div key={b.k}>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{b.k}</div>
                  <div className="mt-1 text-sm font-medium text-slate-200">{b.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
