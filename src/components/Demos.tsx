import { useEffect, useRef, useState } from "react";
import Section, { SectionHeading } from "./Section";
import { demoVideos, type DemoVideo } from "../data/content";
import {
  ArrowIcon,
  ClockIcon,
  FullscreenExitIcon,
  FullscreenIcon,
  PauseIcon,
  PlayIcon,
  SparkIcon,
  VolumeIcon,
  VolumeMutedIcon,
} from "./Icons";
import { cn } from "../utils/cn";

const accentMap: Record<
  string,
  { text: string; grad: string; ring: string; glow: string; dot: string; fill: string }
> = {
  emerald: {
    text: "text-emerald-300",
    grad: "from-emerald-400 to-teal-400",
    ring: "ring-emerald-400/30",
    glow: "bg-emerald-400",
    dot: "bg-emerald-400",
    fill: "#34d399",
  },
  cyan: {
    text: "text-cyan-300",
    grad: "from-cyan-400 to-sky-400",
    ring: "ring-cyan-400/30",
    glow: "bg-cyan-400",
    dot: "bg-cyan-400",
    fill: "#22d3ee",
  },
  indigo: {
    text: "text-indigo-300",
    grad: "from-indigo-400 to-violet-400",
    ring: "ring-indigo-400/30",
    glow: "bg-indigo-400",
    dot: "bg-indigo-400",
    fill: "#a5b4fc",
  },
};

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "–:––";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, "0")}`;
};

/** Styles partagés des curseurs (sliders) — pouce blanc rond sur piste fine. */
const rangeThumb =
  "[&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none " +
  "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow " +
  "[&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:appearance-none " +
  "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white";

/**
 * Lecteur vidéo complet : auto-play muet en boucle au départ,
 * puis lecture/pause, progression (seek), volume et plein écran.
 */
function DemoPlayer({ demo }: { demo: DemoVideo }) {
  const a = accentMap[demo.accent] ?? accentMap.emerald;

  const boxRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const wasPlayingRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Met en pause hors de l'écran (économie de bande passante), reprend au retour.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const v = ref.current;
        if (!v) return;
        if (entry.isIntersecting) {
          if (wasPlayingRef.current && v.paused) void v.play().catch(() => {});
        } else if (!v.paused) {
          wasPlayingRef.current = true;
          v.pause();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  // Suit l'état plein écran (y compris sortie via Échap).
  useEffect(() => {
    const onChange = () => setIsFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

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

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      wasPlayingRef.current = false;
      void v.play().catch(() => {});
    } else {
      wasPlayingRef.current = false;
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) {
      // (ré)activer la lecture au cas où l'autoplay a été bloqué
      void v.play().catch(() => {});
    }
  };

  const changeVolume = (val: number) => {
    const v = ref.current;
    if (!v) return;
    v.volume = val;
    v.muted = val === 0;
    setVolume(val);
    setMuted(v.muted);
  };

  const seek = (val: number) => {
    const v = ref.current;
    if (!v || !Number.isFinite(val)) return;
    v.currentTime = val;
    setTime(val);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    const box = boxRef.current;
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (box?.requestFullscreen) {
      void box.requestFullscreen().catch(() => {
        // repli iOS Safari : plein écran natif de l'élément vidéo
        v?.webkitEnterFullscreen?.();
      });
    } else {
      v?.webkitEnterFullscreen?.();
    }
  };

  const pct = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;
  const controlsVisible = !playing || hovering;

  return (
    <div
      ref={boxRef}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
      className="group/player relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-950"
    >
      <video
        ref={ref}
        src={demo.src}
        poster={demo.poster ?? undefined}
        muted={muted}
        loop
        autoPlay
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onError={() => setError(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onSeeked={(e) => setTime(e.currentTarget.currentTime)}
        className={cn(
          "h-full w-full cursor-pointer",
          isFs ? "object-contain" : "object-cover",
        )}
      />

      {/* voile de survol */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/20" />

      {/* gros bouton central quand la vidéo est en pause */}
      {!playing && (
        <button
          onClick={togglePlay}
          aria-label="Lire la vidéo"
          className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-ink-950/60 text-white shadow-2xl backdrop-blur transition hover:scale-105 hover:border-white/50"
        >
          <span
            className={cn(
              "absolute inset-0 rounded-full bg-gradient-to-br opacity-20 blur-md",
              a.grad,
            )}
          />
          <PlayIcon className="relative h-7 w-7 translate-x-0.5" />
        </button>
      )}

      {/* étiquettes haut gauche */}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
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

      {/* barre de contrôle */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 flex items-center gap-2 border-t border-white/10 bg-ink-950/75 px-3 py-2.5 backdrop-blur-md transition-all duration-300",
          controlsVisible || isFs
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0",
        )}
      >
        <button
          onClick={togglePlay}
          aria-label={playing ? "Mettre en pause" : "Lire"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
        >
          {playing ? (
            <PauseIcon className="h-4 w-4" />
          ) : (
            <PlayIcon className="h-4 w-4 translate-x-0.5" />
          )}
        </button>

        <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-slate-300">
          {fmt(time)} <span className="text-slate-600">/</span> {fmt(duration || 0)}
        </span>

        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.05}
          value={Math.min(time, duration || 0)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Position de lecture"
          className={cn("h-1.5 w-full min-w-0 flex-1 cursor-pointer appearance-none rounded-full", rangeThumb)}
          style={{
            background: `linear-gradient(to right, ${a.fill} 0%, ${a.fill} ${pct}%, rgba(255,255,255,0.22) ${pct}%, rgba(255,255,255,0.22) 100%)`,
          }}
        />

        <button
          onClick={toggleMute}
          aria-label={muted ? "Activer le son" : "Couper le son"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
        >
          {muted ? <VolumeMutedIcon className="h-4 w-4" /> : <VolumeIcon className="h-4 w-4" />}
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          onChange={(e) => changeVolume(Number(e.target.value))}
          aria-label="Volume"
          className={cn(
            "hidden h-1 w-14 shrink-0 cursor-pointer appearance-none rounded-full sm:block",
            rangeThumb,
          )}
          style={{
            background: `linear-gradient(to right, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.9) ${(muted ? 0 : volume) * 100}%, rgba(255,255,255,0.22) ${(muted ? 0 : volume) * 100}%, rgba(255,255,255,0.22) 100%)`,
          }}
        />

        <button
          onClick={toggleFullscreen}
          aria-label={isFs ? "Quitter le plein écran" : "Plein écran"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white transition hover:bg-white/10"
        >
          {isFs ? (
            <FullscreenExitIcon className="h-4 w-4" />
          ) : (
            <FullscreenIcon className="h-4 w-4" />
          )}
        </button>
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
        Lecture automatique muette — barre de contrôle : pause, progression, son et plein écran
      </p>
      <p className="reveal mt-2 text-center text-[12px] leading-relaxed text-slate-600">
        Aperçus conceptuels générés par IA à titre d'illustration — à remplacer par les captures réelles de vos projets.
      </p>
    </Section>
  );
}
