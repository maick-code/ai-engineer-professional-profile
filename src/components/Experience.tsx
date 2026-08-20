import Section, { SectionHeading } from "./Section";
import { experiences } from "../data/content";

export default function Experience() {
  return (
    <Section id="parcours" className="border-t border-white/6">
      <div className="pointer-events-none absolute left-[-6%] top-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-500/8 blur-[120px]" />

      <SectionHeading
        eyebrow="Expérience professionnelle"
        title="Un parcours entre"
        accent="IA, code et infrastructure"
        description="Développement full-stack, formation en intelligence artificielle et administration d'infrastructures Cloud/DevOps."
      />

      <div className="mt-12">
        <div className="relative pl-6 sm:pl-9">
          <div className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-emerald-400/70 via-cyan-400/35 to-transparent sm:left-[11px]" />

          {experiences.map((e, i) => (
            <div key={e.role} className="reveal relative pb-10 last:pb-0">
              <span className="absolute -left-6 top-1.5 flex h-4 w-4 items-center justify-center sm:-left-9">
                <span className="absolute h-4 w-4 rounded-full bg-emerald-400/20" />
                <span className="relative h-2 w-2 rounded-full bg-gradient-to-br from-emerald-300 to-cyan-400 ring-2 ring-ink-950" />
              </span>

              <div className="group glass rounded-2xl p-5 transition hover:border-emerald-400/25 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {e.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/12 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/25">
                          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-400" />
                          En cours
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold leading-tight text-white sm:text-xl">
                      {e.role}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      <span className="text-emerald-300/90">{e.org}</span>
                      <span className="mx-2 text-slate-600">·</span>
                      {e.place}
                    </p>
                  </div>
                  <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-slate-300">
                    {e.period}
                  </span>
                </div>

                <ul className="mt-5 grid gap-2 lg:grid-cols-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-300/90">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-slate-400 transition group-hover:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
