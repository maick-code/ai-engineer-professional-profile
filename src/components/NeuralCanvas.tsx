import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  layer: number;
};

type Signal = {
  a: number;
  b: number;
  t: number;
  speed: number;
};

/**
 * Ambient animated neural-network field rendered on canvas.
 * Nodes drift, edges appear within a radius, and "signals" travel along edges.
 */
export default function NeuralCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let signals: Signal[] = [];
    let raf = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth ?? window.innerWidth;
      height = parent?.clientHeight ?? window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = Math.round((width * height) / 17000);
      const count = Math.max(34, Math.min(110, density));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.7,
        layer: Math.random(),
      }));
      signals = [];
    };

    const linkDist = () => (width < 640 ? 108 : 142);

    const spawnSignal = () => {
      if (nodes.length < 2 || signals.length > 16) return;
      const a = Math.floor(Math.random() * nodes.length);
      let b = -1;
      let best = Infinity;
      for (let i = 0; i < nodes.length; i++) {
        if (i === a) continue;
        const d = Math.hypot(nodes[i].x - nodes[a].x, nodes[i].y - nodes[a].y);
        if (d < linkDist() && d < best) {
          best = d;
          b = i;
        }
      }
      if (b >= 0) signals.push({ a, b, t: 0, speed: 0.006 + Math.random() * 0.012 });
    };

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxD = linkDist();

      // edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d > maxD) continue;
          const alpha = (1 - d / maxD) * 0.3;
          ctx.strokeStyle = `rgba(45, 212, 191, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      // signals
      signals = signals.filter((s) => s.t <= 1);
      for (const s of signals) {
        const A = nodes[s.a];
        const B = nodes[s.b];
        if (!A || !B) continue;
        const x = A.x + (B.x - A.x) * s.t;
        const y = A.y + (B.y - A.y) * s.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, "rgba(125, 240, 210, 0.95)");
        g.addColorStop(1, "rgba(34, 211, 238, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fill();
        if (!reduced) s.t += s.speed;
      }

      // nodes
      for (const n of nodes) {
        const dm = Math.hypot(n.x - mouse.current.x, n.y - mouse.current.y);
        const near = dm < 130;
        ctx.fillStyle = near ? "rgba(167, 243, 208, 0.95)" : `rgba(94, 234, 212, ${0.35 + n.layer * 0.4})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, near ? n.r * 1.9 : n.r, 0, Math.PI * 2);
        ctx.fill();

        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (near) {
            n.x += (n.x - mouse.current.x) * 0.0035;
            n.y += (n.y - mouse.current.y) * 0.0035;
          }
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }

      frame++;
      if (!reduced && frame % 26 === 0) spawnSignal();
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      mouse.current = { x: -9999, y: -9999 };
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
