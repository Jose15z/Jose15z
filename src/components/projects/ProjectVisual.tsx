"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Project } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { BrowserFrame, PhoneFrame, Chip } from "./Frames";
import { DriftChart } from "./DriftChart";
import { RescueBlueprint } from "./RescueBlueprint";

function useLayer(progress: MotionValue<number>, range: number) {
  const reduce = useReducedMotionSafe();
  return useTransform(progress, [0, 1], reduce ? [0, 0] : [range, -range]);
}

function Glow({ color }: { color: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[90px]"
      style={{ background: `radial-gradient(circle, ${color}, transparent 65%)` }}
    />
  );
}

/** Each featured project gets its own composition, built from its real screenshots or real data. */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const slow = useLayer(scrollYProgress, 18);
  const fast = useLayer(scrollYProgress, 56);
  const g = project.gallery;
  const alt = (i: number) => (g[i] ? t(g[i].alt) : project.name);

  const phone = g.findIndex((x) => x.device === "mobile");

  const body = (() => {
    switch (project.visual) {
      case "macro-garden":
        return (
          <div className="relative pb-[8%] pr-[10%]">
            <motion.div style={{ y: slow }}>
              <BrowserFrame src={g[0].src} alt={alt(0)} host="Macro Garden · local demo account" preload={priority} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute bottom-0 right-0 w-[26%]">
              <PhoneFrame src={g[phone]?.src ?? g[0].src} alt={alt(phone)} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute -left-2 bottom-[18%] hidden md:block">
              <Chip>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.accent }} /> barcode · search · photo
              </Chip>
            </motion.div>
          </div>
        );
      case "couplestracker":
        return (
          <div className="relative pb-[6%] pl-[12%]">
            <motion.div style={{ y: slow }}>
              <BrowserFrame src={g[0].src} alt={alt(0)} host="Couples Tracker · local demo profile" preload={priority} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute bottom-0 left-0 w-[24%]">
              <PhoneFrame src={g[phone]?.src ?? g[0].src} alt={alt(phone)} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute right-3 top-[14%] hidden flex-col items-end gap-2 md:flex">
              <Chip>JWT · 15 min</Chip>
              <Chip>refresh · rotating</Chip>
              <Chip>consent scopes</Chip>
            </motion.div>
          </div>
        );
      case "bikego":
        return (
          <div className="relative pb-[6%] pr-[8%]">
            <motion.div style={{ y: slow }}>
              <BrowserFrame src={g[0].src} alt={alt(0)} host="localhost · demo data" preload={priority} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute bottom-0 right-0 w-[24%]">
              <PhoneFrame src={g[6]?.src ?? g[0].src} alt={alt(6)} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute -left-2 bottom-[16%] hidden md:block">
              <Chip>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" /> E2E 25 / 25 passing
              </Chip>
            </motion.div>
          </div>
        );
      case "rescue":
        return (
          <motion.div style={{ y: slow }}>
            <RescueBlueprint />
          </motion.div>
        );
      case "drift":
        return (
          <motion.div style={{ y: slow }} className="mx-auto max-w-[620px]">
            <DriftChart />
          </motion.div>
        );
      case "techpark":
        return (
          <div className="relative pb-[16%] pr-[16%]">
            <motion.div style={{ y: slow }}>
              <BrowserFrame src={g[0].src} alt={alt(0)} host="localhost · demo loader" preload={priority} />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute bottom-0 right-0 w-[46%]">
              <BrowserFrame src={g[1]?.src ?? g[0].src} alt={alt(1)} sizes="(min-width: 1024px) 26vw, 44vw" />
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute -left-2 top-[10%] hidden md:block">
              <Chip>Dijkstra · custom graph</Chip>
            </motion.div>
          </div>
        );
      default:
        return project.cover ? (
          <BrowserFrame src={project.cover.src} alt={t(project.cover.alt)} preload={priority} />
        ) : null;
    }
  })();

  return (
    <div ref={ref} className="relative isolate">
      <Glow color={project.accent} />
      {body}
    </div>
  );
}
