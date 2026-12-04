"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import type { ArchitectureLayer } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { ease } from "@/lib/motion";

/** Layered architecture drawn in code from the project data, with requests flowing between layers. */
export function ArchitectureDiagram({ layers, accent }: { layers: ArchitectureLayer[]; accent: string }) {
  const { t } = useLang();
  const reduce = useReducedMotionSafe();
  return (
    <div className="flex flex-col items-stretch gap-0 lg:flex-row">
      {layers.map((layer, i) => (
        <Fragment key={layer.title.en}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: ease.out, delay: i * 0.1 }}
            className="relative flex-1 rounded-2xl border border-line bg-bg-2 p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: accent }}>
                {t(layer.title)}
              </p>
              <span className="font-mono text-[10px] text-ink-3">L{i + 1}</span>
            </div>
            <ul className="space-y-1.5">
              {layer.items.map((item) => (
                <li key={item} className="rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2 text-[13px] text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          {i < layers.length - 1 && (
            <div aria-hidden className="relative flex h-10 items-center justify-center lg:h-auto lg:w-10">
              <span className="absolute h-full w-px bg-line-strong lg:h-px lg:w-full" />
              {!reduce && (
                <>
                  <motion.span
                    className="absolute hidden h-1.5 w-1.5 rounded-full lg:block"
                    style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
                    animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  />
                  <motion.span
                    className="absolute h-1.5 w-1.5 rounded-full lg:hidden"
                    style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
                    animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  />
                </>
              )}
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
