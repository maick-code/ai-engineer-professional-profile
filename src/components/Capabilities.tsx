import { useState } from "react";
import Section, { SectionHeading } from "./Section";
import { capabilities } from "../data/content";
import { cn } from "../utils/cn";

export default function Capabilities() {
  const [open, setOpen] = useState(0);

  return (
    <Section id="capacites" className="border-t border-white/6">
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-indigo-500/8 blur-[120px]" />

      <SectionHeading
        eyebrow="Capacités en IA"
        title="Le cycle de vie complet,"
        accent="étape par étape"
        description="Du cadrage du besoin jusqu'à l'exploitation en production — cliquez sur une étape pour explorer le détail."
      />

      {/* Stepper */}
      <div className="reveal mt-12">
        <div className="relative">
          <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-gradient-to-r from-emerald-400/50 via-cyan-400/40 to-indigo-400/30 lg:block" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {capabilities.map((c, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={c.id}
                  onClick={() => setOpen(i)}
                  className="group relative text-left"
                >
                  <div className="relative z-10 flex items-center gap-3 lg:block">
                    <span
                      className={cn(
                        "flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border font-display text-base font-bold transition-all duration-300",
                        isOpen
                          ? "border-emerald-400/50 bg-gradient-to-br from-emerald-400 to-cyan-400 text-ink-950 shadow-[0_0_34px_-8px_rgba(52,211,153,0.8)]"
                          : "border-white/12 bg-ink-900 text-slate-400 group-hover:border-emerald-400/35 group-hover:text-emerald-300",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="lg:mt-4">
                      <div className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-slate-500">
                        {c.kicker}
                      </div>
                      <div
                        className={cn(
                          "mt-1 font-display text-[13.5px] font-semibold leading-snug transition-colors",
                          isOpen ? "text-white" : "text-slate-400 group-hover:text-slate-200",
                        )}
                      >
                        {c.title}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail */}
        <div className="glass mt-8 overflow-hidden rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300 ring-1 ring-emerald-400/20">
                Étape {String(open + 1).padStart(2, "0")} / {String(capabilities.length).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white">
                {capabilities[open].title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-slate-400">
                {capabilities[open].description}
              </p>
              <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/8">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                  style={{ width: `${((open + 1) / capabilities.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {capabilities[open].items.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-2.5 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.05]"
                >
                  <span className="font-mono text-[10px] text-emerald-400/60">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[13px] text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
