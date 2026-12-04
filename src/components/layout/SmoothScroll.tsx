"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** Scroll to an element id (or the top) through Lenis when active, natively otherwise. */
export function scrollToTarget(target: string | number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof target === "number") {
    if (instance) instance.scrollTo(target, { duration: 1.2 });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    return;
  }
  const el = document.getElementById(target);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -72, duration: 1.2 });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Freeze page scrolling (modals, menus) — works with and without Lenis. */
export function lockScroll() {
  instance?.stop();
  document.documentElement.style.overflow = "hidden";
}
export function unlockScroll() {
  instance?.start();
  document.documentElement.style.overflow = "";
}

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    // Native scrolling stays untouched on touch devices and for reduced-motion users.
    if (reduce.matches || coarse.matches) return;

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
    instance = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
