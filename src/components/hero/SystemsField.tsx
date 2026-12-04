"use client";

import { useEffect, useRef } from "react";

/**
 * A quiet field of nodes and edges — a nod to distributed systems.
 * Nodes drift slowly; the pointer acts as a "request" that lights up nearby
 * nodes and the edges between them. Pauses off-screen and when the tab is hidden;
 * renders one static frame for reduced-motion users.
 */
export function SystemsField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    type N = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean; glow: number };
    let nodes: N[] = [];
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let raf = 0;
    let visible = true;
    let pulse: { a: number; b: number; t: number }[] = [];

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(34, (w * h) / 16000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: i % 11 === 0 ? 2.2 : 1.1 + Math.random() * 0.6,
        hub: i % 11 === 0,
        glow: 0,
      }));
      pulse = [];
    };

    const LINK = 132;
    const REACH = 190;

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      for (const n of nodes) {
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;
        }
        const d = pointer.active ? Math.hypot(n.x - pointer.x, n.y - pointer.y) : Infinity;
        const target = d < REACH ? 1 - d / REACH : 0;
        n.glow += (target - n.glow) * 0.08;
        // Nodes lean very slightly toward the pointer.
        if (animate && d < REACH) {
          n.x += (pointer.x - n.x) * 0.0016;
          n.y += (pointer.y - n.y) * 0.0016;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = dx * dx + dy * dy;
          if (dist > LINK * LINK) continue;
          const k = 1 - Math.sqrt(dist) / LINK;
          const g = Math.max(a.glow, b.glow);
          ctx.strokeStyle = g > 0.05 ? `rgba(139,124,255,${0.08 + k * 0.5 * g})` : `rgba(255,255,255,${k * 0.075})`;
          ctx.lineWidth = g > 0.05 ? 0.8 : 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Occasional packets travelling along an edge between a hub and a neighbour.
      if (animate && Math.random() < 0.025 && pulse.length < 5) {
        const hubs = nodes.map((n, i) => (n.hub ? i : -1)).filter((i) => i >= 0);
        const a = hubs[Math.floor(Math.random() * hubs.length)];
        if (a !== undefined) {
          let best = -1;
          let bestD = Infinity;
          nodes.forEach((n, i) => {
            if (i === a) return;
            const d = Math.hypot(n.x - nodes[a].x, n.y - nodes[a].y);
            if (d < LINK && d < bestD && Math.random() > 0.3) {
              best = i;
              bestD = d;
            }
          });
          if (best >= 0) pulse.push({ a, b: best, t: 0 });
        }
      }
      pulse = pulse.filter((p) => p.t <= 1);
      for (const p of pulse) {
        const a = nodes[p.a];
        const b = nodes[p.b];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = "rgba(90,169,255,0.9)";
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
        p.t += 0.018;
      }

      for (const n of nodes) {
        const base = n.hub ? 0.5 : 0.28;
        ctx.fillStyle = n.glow > 0.05 ? `rgba(180,170,255,${base + n.glow * 0.6})` : `rgba(255,255,255,${base})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + n.glow * 1.2, 0, Math.PI * 2);
        ctx.fill();
        if (n.hub) {
          ctx.strokeStyle = `rgba(139,124,255,${0.18 + n.glow * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 6 + n.glow * 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const loop = () => {
      if (visible && !document.hidden) draw(true);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = pointer.ty > 0 && pointer.ty < r.height;
    };
    const onLeave = () => (pointer.active = false);

    seed();
    const ro = new ResizeObserver(() => {
      seed();
      if (reduce) draw(false);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    if (reduce) {
      draw(false);
    } else {
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
