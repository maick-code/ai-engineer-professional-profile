import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Demos from "./components/Demos";
import Capabilities from "./components/Capabilities";
import Experience from "./components/Experience";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import { useReveal } from "./hooks/useReveal";
import { cn } from "./utils/cn";

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 transition-[width] duration-150"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      aria-label="Retour en haut"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-ink-900/85 text-emerald-300 backdrop-blur transition-all duration-300 hover:bg-emerald-400/15",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

export default function App() {
  useReveal();

  return (
    <div className="relative min-h-screen bg-ink-950 text-slate-200 antialiased">
      {/* ambient page glow */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(16,185,129,0.10),transparent_60%),radial-gradient(ellipse_60%_50%_at_100%_60%,rgba(34,211,238,0.07),transparent_60%),radial-gradient(ellipse_60%_50%_at_0%_85%,rgba(129,140,248,0.06),transparent_60%)]" />

      <ScrollProgress />
      <Nav />

      <main>
        <Hero />
        <Profile />
        <Skills />
        <Projects />
        <Demos />
        <Capabilities />
        <Experience />
        <Credentials />
        <Contact />
      </main>

      <BackToTop />
    </div>
  );
}
