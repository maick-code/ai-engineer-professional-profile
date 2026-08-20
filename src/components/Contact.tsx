import { profile } from "../data/content";
import { ArrowIcon, GithubIcon, PinIcon } from "./Icons";
import Section from "./Section";

export default function Contact() {
  return (
    <>
      <Section id="contact" className="border-t border-white/6">
        <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" />

        <div className="reveal glass relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

          <div className="relative">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-1.5">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-200">
                Positionnement recherché
              </span>
            </div>

            <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(1.9rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-tight text-white">
              Ingénieur <span className="text-gradient">IA / Machine Learning</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-lg">
              Expert en intégration, entraînement et déploiement de solutions d'intelligence artificielle.
              Disponible pour des missions couvrant l'ensemble du cycle de vie d'un modèle.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_18px_44px_-18px_rgba(52,211,153,0.95)] transition hover:brightness-110"
              >
                <GithubIcon className="h-4 w-4" />
                {profile.githubLabel}
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://github.com/maick-code/Plateforme"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-emerald-400/40 hover:bg-emerald-400/10"
              >
                Projet principal
              </a>
            </div>

            <div className="mt-10 grid gap-3 border-t border-white/8 pt-8 sm:grid-cols-3">
              {[
                { k: "Localisation", v: profile.location, icon: <PinIcon className="h-4 w-4" /> },
                { k: "Projet phare", v: "maick-code/Plateforme", icon: <GithubIcon className="h-4 w-4" /> },
                { k: "IA générative", v: "maick-code/Chatbot", icon: <GithubIcon className="h-4 w-4" /> },
              ].map((c) => (
                <div
                  key={c.k}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-left"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {c.k}
                    </span>
                    <span className="block truncate text-[13px] font-medium text-slate-100">{c.v}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-white/6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 font-display text-[11px] font-bold text-ink-950">
              MN
            </span>
            <span className="text-[13px] text-slate-400">
              © {new Date().getFullYear()} {profile.name} — Ingénieur IA / ML
            </span>
          </div>
          <p className="text-center font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-600 sm:text-right">
            Données → Modèle → Application → Déploiement
          </p>
        </div>
      </footer>
    </>
  );
}
