import { useEffect, useMemo, useState } from "react";
import { navLinks, profile } from "../data/content";
import { useActiveSection } from "../hooks/useReveal";
import { GithubIcon } from "./Icons";
import { cn } from "../utils/cn";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("profil");
  const ids = useMemo(() => navLinks.map((l) => l.id), []);

  useActiveSection(ids, setActive);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2.5" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4",
            scrolled
              ? "glass shadow-[0_18px_50px_-24px_rgba(16,185,129,0.55)]"
              : "border border-transparent bg-transparent",
          )}
        >
          <a href="#top" className="group flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 font-display text-sm font-bold text-ink-950 shadow-lg shadow-emerald-500/25">
              MN
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse-dot rounded-full bg-emerald-300 ring-2 ring-ink-950" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-sm font-semibold tracking-tight text-white">
                Maick Dane Nkou
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300/70">
                AI / ML Engineer
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                  active === link.id ? "text-emerald-300" : "text-slate-400 hover:text-white",
                )}
              >
                {active === link.id && (
                  <span className="absolute inset-0 rounded-lg bg-emerald-400/10 ring-1 ring-emerald-400/25" />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-white sm:flex"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-200 lg:hidden"
            >
              <span className="relative block h-3.5 w-4">
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-4 bg-current transition-all",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-1.5 h-0.5 w-4 bg-current transition-all",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-4 bg-current transition-all",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          className={cn(
            "overflow-hidden transition-all duration-400 lg:hidden",
            open ? "mt-2 max-h-96 opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <div className="glass grid grid-cols-2 gap-1 rounded-2xl p-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
