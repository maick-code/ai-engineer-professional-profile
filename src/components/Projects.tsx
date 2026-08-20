import { useState } from "react";
import Section, { SectionHeading } from "./Section";
import { projects, type Project } from "../data/content";
import { ArrowIcon, CheckIcon, GithubIcon, SparkIcon } from "./Icons";
import { cn } from "../utils/cn";

const accentMap: Record<string, { text: string; ring: string; bg: string; grad: string; dot: string }> = {
  emerald: {
    text: "text-emerald-300",
    ring: "ring-emerald-400/30",
    bg: "bg-emerald-400/[0.07]",
    grad: "from-emerald-400 to-teal-400",
    dot: "bg-emerald-400",
  },
  cyan: {
    text: "text-cyan-300",
    ring: "ring-cyan-400/30",
    bg: "bg-cyan-400/[0.07]",
    grad: "from-cyan-400 to-sky-400",
    dot: "bg-cyan-400",
  },
  indigo: {
    text: "text-indigo-300",
    ring: "ring-indigo-400/30",
    bg: "bg-indigo-400/[0.07]",
    grad: "from-indigo-400 to-violet-400",
    dot: "bg-indigo-400",
  },
};

function Pipeline({ steps, accent }: { steps: string[]; accent: string }) {
  const a = accentMap[accent];
  return (
    <div className="relative">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s} className="group relative">
            <div
              className={cn(
                "relative flex h-full items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br font-mono text-[10px] font-bold text-ink-950",
                  a.grad,
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[12.5px] font-medium leading-tight text-slate-200">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <span className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 lg:block">
                <span className={cn("block h-1.5 w-1.5 rounded-full", a.dot)} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Architecture({ layers, accent }: { layers: { layer: string; detail: string }[]; accent: string }) {
  const a = accentMap[accent];
  return (
    <div className="space-y-1.5">
      {layers.map((l, i) => (
        <div key={l.layer}>
          <div
            className={cn(
              "group relative flex flex-col gap-1 overflow-hidden rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3 transition hover:border-white/20 sm:flex-row sm:items-center sm:justify-between sm:gap-4",
            )}
            style={{ marginLeft: `${Math.min(i, 2) * 8}px`, marginRight: `${Math.min(i, 2) * 8}px` }}
          >
            <span
              className={cn(
                "pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b opacity-70",
                a.grad,
              )}
            />
            <span className="pl-2 font-display text-[13.5px] font-semibold text-white">{l.layer}</span>
            <span className="pl-2 font-mono text-[11px] text-slate-400 sm:pl-0 sm:text-right">{l.detail}</span>
          </div>
          {i < layers.length - 1 && (
            <div className="flex justify-center py-0.5">
              <svg className={cn("h-3.5 w-3.5", a.text)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4" opacity="0.55" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectPanel({ p }: { p: Project }) {
  const a = accentMap[p.accent];
  return (
    <div className="glass relative overflow-hidden rounded-3xl">
      <div
        className={cn(
          "pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br opacity-15 blur-3xl",
          a.grad,
        )}
      />

      {/* Header */}
      <div className="border-b border-white/8 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "rounded-lg bg-gradient-to-br px-2.5 py-1 font-mono text-[11px] font-bold text-ink-950",
                  a.grad,
                )}
              >
                {p.index}
              </span>
              <span className={cn("font-mono text-[10px] uppercase tracking-[0.2em]", a.text)}>
                Projet IA
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
              {p.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">{p.subtitle}</p>
          </div>
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-[13px] font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/[0.08]"
          >
            <GithubIcon className="h-4 w-4" />
            <span className="hidden font-mono text-[11px] sm:inline">{p.repoLabel}</span>
            <span className="sm:hidden">Repo</span>
            <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
        {/* Problem + solution */}
        <div className="space-y-6">
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Problématique</h4>
            <p className="mt-3 rounded-xl border-l-2 border-white/15 bg-white/[0.02] py-3 pl-4 pr-3 text-[14px] leading-relaxed text-slate-300">
              {p.problem}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Solution développée
            </h4>
            <ul className="mt-3 space-y-2">
              {p.solution.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-300">
                  <CheckIcon className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", a.text)} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Architecture */}
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Architecture</h4>
          <div className="mt-3">
            <Architecture layers={p.architecture} accent={p.accent} />
          </div>
        </div>
      </div>

      {/* Pipeline */}
      <div className="border-t border-white/8 p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-3">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Pipeline IA</h4>
          <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
        </div>
        <Pipeline steps={p.pipeline} accent={p.accent} />
      </div>

      {/* Features + metrics */}
      <div className="grid gap-8 border-t border-white/8 p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Fonctionnalités IA</h4>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {p.features.map((f) => (
              <div
                key={f}
                className="flex items-start gap-2.5 rounded-lg border border-white/6 bg-white/[0.02] px-3 py-2.5 text-[12.5px] leading-snug text-slate-300 transition hover:border-white/16 hover:bg-white/[0.04]"
              >
                <SparkIcon className={cn("mt-px h-3.5 w-3.5 shrink-0", a.text)} />
                {f}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {p.metrics && (
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Métriques d'évaluation
              </h4>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {p.metrics.map((m) => (
                  <div
                    key={m.label}
                    className={cn("rounded-xl px-3.5 py-3 ring-1", a.bg, a.ring)}
                  >
                    <div className={cn("font-display text-lg font-bold", a.text)}>{m.label}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-400">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Technologies</h4>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-white/25 hover:text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find((p) => p.id === activeId) ?? projects[0];

  return (
    <Section id="projets" className="border-t border-white/6">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/8 blur-[140px]" />

      <SectionHeading
        eyebrow="Projets IA"
        title="Des modèles qui vivent"
        accent="en production"
        description="Trois réalisations couvrant la prévision de séries temporelles, l'IA générative appliquée à l'éducation et la pratique data science."
      />

      {/* Tabs */}
      <div className="reveal mt-10 grid gap-3 sm:grid-cols-3">
        {projects.map((p) => {
          const a = accentMap[p.accent];
          const isActive = p.id === activeId;
          return (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300",
                isActive
                  ? cn("border-white/20 bg-white/[0.05]", a.ring, "ring-1")
                  : "border-white/8 bg-white/[0.02] hover:border-white/16 hover:bg-white/[0.04]",
              )}
            >
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r transition-opacity duration-300",
                  a.grad,
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50",
                )}
              />
              <div className="flex items-center gap-2.5">
                <span className={cn("font-mono text-[11px] font-bold", isActive ? a.text : "text-slate-500")}>
                  {p.index}
                </span>
                <span className={cn("h-1 w-1 rounded-full", isActive ? a.dot : "bg-slate-600")} />
                <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-500">
                  {p.tech[0]} · {p.tech[1]}
                </span>
              </div>
              <div
                className={cn(
                  "mt-2 font-display text-[15px] font-semibold leading-snug",
                  isActive ? "text-white" : "text-slate-300",
                )}
              >
                {p.title}
              </div>
            </button>
          );
        })}
      </div>

      <div className="reveal mt-6">
        <ProjectPanel key={active.id} p={active} />
      </div>
    </Section>
  );
}
