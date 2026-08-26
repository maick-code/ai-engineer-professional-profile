import { useRef, useState } from "react";
import Section, { SectionHeading } from "./Section";
import { demoVideos, type DemoVideo } from "../data/content";
import { ArrowIcon, ClockIcon, PlayIcon, SparkIcon, VolumeIcon, VolumeMutedIcon } from "./Icons";
import { cn } from "../utils/cn";

const accentMap: Record<string, { text: string; grad: string; ring: string; glow: string; dot: string }> = {
  emerald: {
    text: "text-emerald-300",
    grad: "from-emerald-400 to-teal-400",
    ring: "ring-emerald-400/30",
    glow: "bg-emerald-400",
    dot: "bg-emerald-400",
  },
  cyan: {
    text: "text-cyan-300",
    grad: "from-cyan-400 to-sky-400",
    ring: "ring-cyan-400/30",
    glow: "bg-cyan-400",
    dot: "bg-cyan-400",
  },
  indigo: {
    text: "text-indigo-300",
    grad: "from-indigo-400 to-violet-400",
    ring: "ring-indigo-400/30",
    glow: "bg-indigo-400",
    dot: "bg-indigo-400",
  },
};

/**
 * Lecteur auto-play muet en boucle.
 * Clic / bouton pour activer (ou couper) le son.
 */
function DemoPlayer({ demo }: { demo: DemoVideo }) {
  const a = accentMap[demo.accent] ?? accentMap.emerald;
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);

  if (!demo.src || error) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.02]">
        {/* fond décoratif */}
        <div
          className={cn(
            "pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br opacity-15 blur-3xl",
            a.grad,
          )}
        />
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
        <div className="relative flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
          <span
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-ink-950 shadow-lg",
              a.grad,
            )}
          >
            <PlayIcon className="h-6 w-6 translate-x-0.5" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-white">Démo en préparation</p>
            <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-400">
              La vidéo de démonstration sera ajoutée prochainement. Revenez bientôt !
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
            {demo.duration ? `${demo.duration} · ` : ""}bientôt disponible
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-950">
      <video
        ref={ref}
        src={demo.src}
        poster={demo.poster ?? undefined}
        muted={muted}
        loop
        autoPlay
        playsInline
        preload="metadata"
        onError={() => setError(true)}
        className="h-full w-full object-cover"
      />

      {/* voile de survol */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-ink-950/20 opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

      {/* bouton son — auto-play muet, clic pour activer le son */}
      <button
        onClick={() => {
          const v = ref.current;
          if (v) {
            v.muted = !muted;
            setMuted(v.muted);
            if (!v.muted) {
              // (ré)activer la lecture au cas où l'autoplay a été bloqué
              void v.play().catch(() => {});
            }
          }
        }}
        aria-label={muted ? "Activer le son" : "Couper le son"}
        className={cn(
          "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-ink-950/70 text-white backdrop-blur transition hover:border-white/40 hover:bg-ink-950",
        )}
      >
        {muted ? <VolumeMutedIcon className="h-4 w-4" /> : <VolumeIcon className="h-4 w-4" />}
      </button>

      {/* étiquette bas */}
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2">
        <span className="rounded-md border border-white/15 bg-ink-950/70 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
          Démo
        </span>
        {demo.duration && (
          <span className="flex items-center gap-1 rounded-md border border-white/15 bg-ink-950/70 px-2 py-1 font-mono text-[10px] text-slate-200 backdrop-blur">
            <ClockIcon className="h-3 w-3" />
            {demo.duration}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Demos() {
  return (
    <Section id="demos" className="border-t border-white/6">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[140px]" />

      <SectionHeading
        eyebrow="Démos vidéo"
        title="Les projets en action"
        accent="en mouvement"
        description="Un aperçu concret de chaque solution : interface, flux de données et résultats, capturés en vidéo."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {demoVideos.map((demo) => {
          const a = accentMap[demo.accent] ?? accentMap.emerald;
          const ready = Boolean(demo.src);
          return (
            <article
              key={demo.id}
              className="reveal group flex flex-col overflow-hidden rounded-3xl glass transition duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <DemoPlayer demo={demo} />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className={cn("h-1.5 w-1.5 rounded-full", a.dot)} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {ready ? "Démo disponible" : "À venir"}
                  </span>
                  {demo.generated && (
                    <span className="rounded-md border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-amber-300">
                      Aperçu IA
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                  {demo.projectTitle}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{demo.kicker}</p>

                <div className="mt-5 flex items-center gap-2.5 pt-1">
                  <a
                    href={`#projets`}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium transition",
                      "border border-white/12 bg-white/[0.04] text-slate-100 hover:border-white/30 hover:bg-white/[0.08]",
                    )}
                  >
                    <SparkIcon className="h-3.5 w-3.5" />
                    <span className="hidden font-mono text-[11px] sm:inline">Voir la fiche projet</span>
                    <span className="sm:hidden">Fiche projet</span>
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="reveal mt-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600">
        Vidéos en auto-play muet — cliquez sur l'icône son pour activer l'audio
      </p>
      <p className="reveal mt-2 text-center text-[12px] leading-relaxed text-slate-600">
        Aperçus conceptuels générés par IA à titre d'illustration — à remplacer par les captures réelles de vos projets.
      </p>
    </Section>
  );
}
