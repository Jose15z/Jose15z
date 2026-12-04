"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type Mode = "default" | "link" | "view" | "text";

/**
 * A two-part desktop cursor: a precise dot plus an interpolated ring.
 * Elements opt into labels with data-cursor="view" and data-cursor-label="…".
 * Disabled for touch devices and reduced motion; native cursor remains for inputs.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 420, damping: 38, mass: 0.5 });
  const lastTarget = useRef<Element | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const last = { x: -100, y: -100 };
    const classify = (target: Element | null) => {
      if (target === lastTarget.current) return;
      lastTarget.current = target;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode((labelled.dataset.cursor as Mode) || "link");
        setLabel(labelled.dataset.cursorLabel || "");
        return;
      }
      if (target?.closest("input, textarea, [contenteditable='true']")) {
        setMode("text");
      } else if (target?.closest("a, button, [role='button'], label, select, summary")) {
        setMode("link");
      } else {
        setMode("default");
      }
      setLabel("");
    };
    // Re-check what is under a still pointer after clicks (dialogs open) and scrolling.
    let pending = 0;
    const refresh = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => classify(document.elementFromPoint(last.x, last.y)));
    };
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      last.x = e.clientX;
      last.y = e.clientY;
      setVisible(true);
      classify(e.target as Element | null);
    };
    const onClick = () => window.setTimeout(refresh, 80);
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("click", onClick);
    window.addEventListener("scroll", refresh, { passive: true });
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", refresh);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ring =
    mode === "view"
      ? { size: 104, bg: "rgba(139,124,255,0.92)", border: "rgba(139,124,255,0)" }
      : mode === "link"
        ? { size: 52, bg: "rgba(139,124,255,0.10)", border: "rgba(139,124,255,0.75)" }
        : mode === "text"
          ? { size: 6, bg: "rgba(255,255,255,0)", border: "rgba(255,255,255,0)" }
          : { size: 34, bg: "rgba(255,255,255,0)", border: "rgba(255,255,255,0.32)" };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ring.size,
          height: ring.size,
          backgroundColor: ring.bg,
          borderColor: ring.border,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        <span className="absolute inset-0 rounded-full border" style={{ borderColor: "inherit" }} />
        {mode === "view" && label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-2 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.14em] text-[#0b0b10]"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && mode !== "view" ? 1 : 0, scale: mode === "text" ? 0.5 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
