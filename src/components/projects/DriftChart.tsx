"use client";

import { motion } from "motion/react";
import { useLang } from "@/lib/i18n";
import { ease } from "@/lib/motion";

/**
 * Real output of `drift-detector` run against the repository's sample decisions.csv
 * (baseline 2025-11-30 → 2025-12-20, 9 rows; recent 2025-12-21 → 2025-12-27, 3 rows).
 */
const metrics = [
  { key: "approve_rate", label: { en: "Approval rate", es: "Tasa de aprobación" }, base: 0.22, recent: 0.0, alert: "HIGH" },
  { key: "manual_review_rate", label: { en: "Manual review", es: "Revisión manual" }, base: 0.44, recent: 0.67, alert: "MEDIUM" },
  { key: "avg_confidence", label: { en: "Avg. confidence", es: "Confianza prom." }, base: 0.74, recent: 0.64, alert: null },
  { key: "disagreement_rate", label: { en: "Disagreement", es: "Desacuerdo" }, base: 0.0, recent: 0.0, alert: null },
] as const;

export const driftAlerts = [
  { type: "APPROVAL_RATE_DRIFT", severity: "HIGH", detail: "0.22 → 0.00" },
  { type: "MANUAL_LOAD_SPIKE", severity: "MEDIUM", detail: "0.44 → 0.67" },
] as const;

export function DriftChart({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0e14] p-5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] md:p-7">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2">
          {t({ en: "Drift report", es: "Reporte de drift" })}
        </p>
        <p className="font-mono text-[10px] text-ink-3">
          {t({ en: "baseline", es: "base" })} 11-30 → 12-20 · {t({ en: "recent", es: "reciente" })} 12-21 → 12-27
        </p>
      </div>

      <div className="space-y-5">
        {metrics.map((m, i) => (
          <div key={m.key}>
            <div className="mb-2 flex items-center justify-between gap-3 text-xs">
              <span className="text-ink-2">{t(m.label)}</span>
              <span className="font-mono tabular-nums text-ink">
                {m.base.toFixed(2)} <span className="text-ink-3">→</span>{" "}
                <span style={{ color: m.alert === "HIGH" ? "#ff7a7a" : m.alert === "MEDIUM" ? "#f5b83d" : undefined }}>
                  {m.recent.toFixed(2)}
                </span>
              </span>
            </div>
            <div className="space-y-1">
              {[
                { v: m.base, c: "rgba(255,255,255,0.22)" },
                { v: m.recent, c: m.alert === "HIGH" ? "#ff7a7a" : m.alert === "MEDIUM" ? "#f5b83d" : "#7aa2ff" },
              ].map((b, j) => (
                <div key={j} className="h-1.5 overflow-hidden rounded-full bg-white/[0.04]">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: b.c }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(b.v * 100, 0.8)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: ease.out, delay: 0.15 + i * 0.1 + j * 0.08 }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mt-7 grid gap-2 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
          {driftAlerts.map((a) => (
            <div key={a.type} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5">
              <span className="truncate font-mono text-[10px] text-ink">{a.type}</span>
              <span
                className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold"
                style={{
                  color: a.severity === "HIGH" ? "#ff9a9a" : "#f5c46a",
                  background: a.severity === "HIGH" ? "rgba(255,122,122,0.12)" : "rgba(245,184,61,0.12)",
                }}
              >
                {a.severity}
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 flex items-center gap-4 font-mono text-[10px] text-ink-3">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 rounded-full bg-white/25" /> {t({ en: "21-day baseline", es: "base de 21 días" })}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 rounded-full bg-[#7aa2ff]" /> {t({ en: "7-day recent", es: "últimos 7 días" })}
        </span>
      </div>
    </div>
  );
}
