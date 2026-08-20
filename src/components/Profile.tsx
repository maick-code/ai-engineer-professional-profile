import Section, { SectionHeading } from "./Section";
import { profile, pillars } from "../data/content";
import { Icon, GithubIcon, ArrowIcon } from "./Icons";

export default function Profile() {
  return (
    <Section id="profil">
      <div className="pointer-events-none absolute left-[-10%] top-1/3 -z-10 h-80 w-80 rounded-full bg-emerald-500/8 blur-[110px]" />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Profil professionnel"
            title="Concevoir, entraîner et"
            accent="déployer l'IA."
          />

          <blockquote className="reveal mt-8 rounded-2xl border-l-2 border-emerald-400/60 bg-gradient-to-r from-emerald-400/[0.07] to-transparent py-5 pl-5 pr-4">
            <p className="font-display text-lg leading-snug text-white sm:text-xl">« {profile.quote} »</p>
          </blockquote>

          <div className="reveal mt-8 space-y-3">
            {pillars.map((p) => (
              <div
                key={p.n}
                className="group flex items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.04]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-emerald-400/70">0{p.n}</span>
                    <h3 className="font-display text-[15px] font-semibold text-white">{p.title}</h3>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-400">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal">
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300 ring-1 ring-emerald-400/20">
                AI Engineering
              </span>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300 ring-1 ring-cyan-400/20">
                MLOps
              </span>
              <span className="rounded-full bg-indigo-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-300 ring-1 ring-indigo-400/20">
                Full-Stack
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {profile.summary.map((para, i) => (
                <p key={i} className="text-[14.5px] leading-relaxed text-slate-300/90">
                  <span className="mr-2 font-mono text-[11px] text-emerald-400/60">{`0${i + 1}`}</span>
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 border-t border-white/8 pt-6 sm:grid-cols-2">
              <a
                href="https://github.com/maick-code/Plateforme"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-emerald-400/40 hover:bg-emerald-400/[0.06]"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Projet phare
                  </span>
                  <span className="block text-sm font-medium text-white">Plateforme de prévision</span>
                </span>
                <ArrowIcon className="h-4 w-4 text-emerald-300 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://github.com/maick-code/Chatbot"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    IA générative
                  </span>
                  <span className="block text-sm font-medium text-white">EduAssistant (Gemini)</span>
                </span>
                <GithubIcon className="h-4 w-4 text-cyan-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
