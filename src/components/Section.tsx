import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("reveal max-w-3xl", align === "center" && "mx-auto text-center")}>
      <div
        className={cn(
          "inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-2.5 pr-3.5",
          align === "center" && "mx-auto",
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400">{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-[clamp(1.85rem,4.2vw,3rem)] font-bold leading-[1.05] tracking-tight text-white">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">{description}</p>
      )}
    </div>
  );
}

export default function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">{children}</div>
    </section>
  );
}
