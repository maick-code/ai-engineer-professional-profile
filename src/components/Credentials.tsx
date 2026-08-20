import Section, { SectionHeading } from "./Section";
import { certifications, education, interests, languages } from "../data/content";
import { BadgeIcon, CapIcon, GlobeIcon, SparkIcon } from "./Icons";
import { cn } from "../utils/cn";

const familyStyle: Record<string, string> = {
  ai: "from-emerald-400 to-teal-400",
  data: "from-cyan-400 to-sky-400",
  dev: "from-indigo-400 to-violet-400",
  network: "from-amber-400 to-orange-400",
  security: "from-rose-400 to-pink-400",
};

const familyLabel: Record<string, string> = {
  ai: "IA / ML",
  data: "Data",
  dev: "Dev",
  network: "Réseaux",
  security: "Sécurité",
};

export default function Credentials() {
  return (
    <Section id="certifications" className="border-t border-white/6">
      <div className="pointer-events-none absolute right-[-8%] top-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-500/8 blur-[130px]" />

      <SectionHeading
        eyebrow="Formations & certifications"
        title="Une base technique"
        accent="certifiée et large"
        description="Intelligence artificielle, data, développement, réseaux et cybersécurité — validés par Stanford, DeepLearning.AI, Google, Meta et Cisco."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {/* Certifications */}
        <div className="reveal lg:col-span-2">
          <div className="glass h-full rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/12 text-emerald-300 ring-1 ring-emerald-400/20">
                <BadgeIcon className="h-[18px] w-[18px]" />
              </span>
              <h3 className="font-display text-lg font-semibold text-white">Certifications</h3>
              <span className="ml-auto font-mono text-[11px] text-slate-500">{certifications.length} titres</span>
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-3 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <span
                    className={cn(
                      "h-8 w-1 shrink-0 rounded-full bg-gradient-to-b",
                      familyStyle[c.family],
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13.5px] font-medium text-slate-100">{c.name}</div>
                    <div className="truncate font-mono text-[10.5px] text-slate-500">{c.issuer}</div>
                  </div>
                  <span className="shrink-0 rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
                    {familyLabel[c.family]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education + languages */}
        <div className="reveal space-y-4">
          <div className="glass relative overflow-hidden rounded-2xl p-6">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/10 blur-2xl" />
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/20">
                <CapIcon className="h-[18px] w-[18px]" />
              </span>
              <h3 className="font-display text-lg font-semibold text-white">Formation académique</h3>
            </div>
            <div className="mt-5">
              <div className="font-display text-[15px] font-semibold leading-snug text-white">
                {education.degree}
              </div>
              <div className="mt-1.5 inline-block rounded-md bg-emerald-400/10 px-2.5 py-1 font-mono text-[10.5px] text-emerald-300">
                {education.option}
              </div>
              <div className="mt-4 space-y-1 border-t border-white/8 pt-4 text-[13px] text-slate-400">
                <div className="text-slate-200">{education.school}</div>
                <div>{education.place}</div>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-400/12 text-indigo-300 ring-1 ring-indigo-400/20">
                <GlobeIcon className="h-[18px] w-[18px]" />
              </span>
              <h3 className="font-display text-lg font-semibold text-white">Langues</h3>
            </div>
            <div className="mt-5 space-y-4">
              {languages.map((l) => (
                <div key={l.name}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium text-slate-100">{l.name}</span>
                    <span className="font-mono text-[11px] text-slate-400">{l.level}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                      style={{ width: `${l.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interests */}
      <div className="reveal mt-4">
        <div className="glass rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/12 text-violet-300 ring-1 ring-violet-400/20">
              <SparkIcon className="h-[18px] w-[18px]" />
            </span>
            <h3 className="font-display text-lg font-semibold text-white">Recherche & centres d'intérêt</h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {interests.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12.5px] text-slate-300 transition hover:-translate-y-0.5 hover:border-emerald-400/35 hover:bg-emerald-400/[0.07] hover:text-white"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
