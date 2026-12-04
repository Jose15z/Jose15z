"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { skills, categories, type Skill, type SkillCategory } from "@/data/skills";
import { getProject } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { ease } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const W = 1000;
const H = 640;
const CX = W / 2;
const CY = H / 2;

const catColor: Record<SkillCategory, string> = {
  languages: "#8b7cff",
  backend: "#a493ff",
  frontend: "#5aa9ff",
  data: "#7cc4ff",
  infra: "#b9b3ff",
  ai: "#c59bff",
};

type Pos = { x: number; y: number };
// Rounded so server and client produce identical markup.
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Hand-placed so pills never collide; coordinates are in the 1000×640 viewBox. */
const HUBS: Record<SkillCategory, Pos> = {
  languages: { x: 190, y: 135 },
  backend: { x: 505, y: 100 },
  frontend: { x: 830, y: 250 },
  data: { x: 800, y: 470 },
  infra: { x: 470, y: 548 },
  ai: { x: 170, y: 432 },
};
const NODES: Record<string, Pos> = {
  java: { x: 104, y: 70 },
  python: { x: 240, y: 62 },
  javascript: { x: 84, y: 135 },
  typescript: { x: 312, y: 135 },
  csharp: { x: 118, y: 205 },
  elixir: { x: 262, y: 205 },
  spring: { x: 395, y: 40 },
  fastapi: { x: 560, y: 34 },
  rest: { x: 672, y: 96 },
  security: { x: 392, y: 168 },
  ddd: { x: 612, y: 168 },
  unity: { x: 712, y: 36 },
  react: { x: 912, y: 196 },
  css: { x: 896, y: 312 },
  postgres: { x: 690, y: 412 },
  neon: { x: 910, y: 420 },
  flyway: { x: 712, y: 532 },
  h2: { x: 892, y: 532 },
  docker: { x: 338, y: 510 },
  git: { x: 318, y: 590 },
  vercel: { x: 606, y: 510 },
  render: { x: 622, y: 590 },
  junit: { x: 470, y: 612 },
  gemini: { x: 84, y: 368 },
  llmeval: { x: 262, y: 362 },
  prompting: { x: 124, y: 500 },
  monitoring: { x: 262, y: 508 },
};

function useLayout() {
  return useMemo(() => {
    const hubs = new Map<SkillCategory, Pos>(Object.entries(HUBS) as [SkillCategory, Pos][]);
    const nodes = new Map<string, Pos>();
    skills.forEach((s) => nodes.set(s.id, NODES[s.id] ?? HUBS[s.category]));
    return { hubs, nodes };
  }, []);
}

function Detail({ skill, onClose }: { skill: Skill | null; onClose: () => void }) {
  const { t } = useLang();
  const cat = skill ? categories.find((c) => c.id === skill.category) : null;
  return (
    <div className="relative min-h-[260px] rounded-3xl border border-line bg-bg-2/80 p-6 backdrop-blur md:p-7" aria-live="polite">
      <AnimatePresence mode="wait">
        {skill ? (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: ease.out }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow" style={{ color: catColor[skill.category] }}>
                  {cat && t(cat.label)}
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{skill.name}</p>
              </div>
              <button type="button" onClick={onClose} aria-label={t(ui.skills.reset)} className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-2 hover:text-ink">
                <X size={14} aria-hidden />
              </button>
            </div>
            {skill.note && <p className="mt-3 text-sm text-ink-2">{t(skill.note)}</p>}

            <p className="eyebrow mt-6 text-ink-3">{t(ui.skills.usedIn)}</p>
            {skill.projects.length ? (
              <ul className="mt-3 space-y-1">
                {skill.projects.map((slug) => {
                  const p = getProject(slug);
                  if (!p) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/projects/${slug}`} className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 -mx-3 text-sm text-ink transition-colors hover:bg-surface">
                        <span className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
                          {p.name}
                        </span>
                        <ArrowUpRight size={14} className="text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-ink-2">{t(ui.skills.noProjects)}</p>
            )}
            {skill.related.length > 0 && (
              <p className="mt-5 font-mono text-[11px] text-ink-3">
                ↔ {skill.related.map((id) => skills.find((s) => s.id === id)?.name).filter(Boolean).join(" · ")}
              </p>
            )}
          </motion.div>
        ) : (
          <motion.div key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full min-h-[210px] flex-col justify-between">
            <p className="eyebrow">{t(ui.skills.hint)}</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {categories.map((c) => (
                <span key={c.id} className="flex items-center gap-2 text-xs text-ink-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: catColor[c.id] }} />
                  {t(c.label)}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Constellation() {
  const { t } = useLang();
  const { hubs, nodes } = useLayout();
  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const focusId = hover ?? selected;
  const focus = focusId ? skills.find((s) => s.id === focusId) ?? null : null;

  const lit = useMemo(() => {
    if (!focus) return null;
    const set = new Set<string>([focus.id, ...focus.related]);
    // Also light skills that point back to this one.
    skills.forEach((s) => s.related.includes(focus.id) && set.add(s.id));
    // And skills sharing a project, so the "used together" cluster reads.
    return set;
  }, [focus]);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const out: { a: string; b: string }[] = [];
    skills.forEach((s) =>
      s.related.forEach((r) => {
        const k = [s.id, r].sort().join("|");
        if (!seen.has(k) && nodes.has(r)) {
          seen.add(k);
          out.push({ a: s.id, b: r });
        }
      }),
    );
    return out;
  }, [nodes]);

  const toggle = (id: string) => setSelected((cur) => (cur === id ? null : id));

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          id="skills-title"
          index="04"
          eyebrow={t(ui.skills.eyebrow)}
          lines={[t(ui.skills.title)]}
          aside={<p className="max-w-sm text-base leading-relaxed text-ink-2">{t(ui.skills.body)}</p>}
        />

        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-center">
          {/* Constellation (tablet & desktop) */}
          <Reveal className="hidden md:block lg:col-span-8">
            <div className="relative aspect-[1000/640] w-full select-none" onMouseLeave={() => setHover(null)}>
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
                <defs>
                  <radialGradient id="core" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(139,124,255,0.25)" />
                    <stop offset="100%" stopColor="rgba(139,124,255,0)" />
                  </radialGradient>
                </defs>
                <circle cx={CX} cy={CY} r={150} fill="url(#core)" />
                <ellipse cx={CX} cy={CY} rx={330} ry={225} fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 6" />
                {/* hub spokes */}
                {categories.map((c) => {
                  const h = hubs.get(c.id)!;
                  return <line key={c.id} x1={CX} y1={CY} x2={h.x} y2={h.y} stroke="rgba(255,255,255,0.05)" />;
                })}
                {/* category → skill */}
                {skills.map((s) => {
                  const h = hubs.get(s.category)!;
                  const n = nodes.get(s.id)!;
                  const on = lit?.has(s.id);
                  return (
                    <line
                      key={`h-${s.id}`}
                      x1={h.x}
                      y1={h.y}
                      x2={n.x}
                      y2={n.y}
                      stroke={on ? catColor[s.category] : "rgba(255,255,255,0.08)"}
                      strokeOpacity={lit && !on ? 0.3 : 1}
                      style={{ transition: "stroke 0.3s, stroke-opacity 0.3s" }}
                    />
                  );
                })}
                {/* relations */}
                {edges.map(({ a, b }) => {
                  const pa = nodes.get(a)!;
                  const pb = nodes.get(b)!;
                  const on = focus && (a === focus.id || b === focus.id);
                  const mx = r2((pa.x + pb.x) / 2 + (CX - (pa.x + pb.x) / 2) * 0.12);
                  const my = r2((pa.y + pb.y) / 2 + (CY - (pa.y + pb.y) / 2) * 0.12);
                  return (
                    <path
                      key={`${a}-${b}`}
                      d={`M${pa.x} ${pa.y} Q${mx} ${my} ${pb.x} ${pb.y}`}
                      fill="none"
                      stroke={on ? "var(--accent)" : "rgba(139,124,255,0.12)"}
                      strokeWidth={on ? 1.4 : 0.8}
                      strokeDasharray={on ? undefined : "3 5"}
                      style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                    />
                  );
                })}
                <text x={CX} y={CY - 6} textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="600" letterSpacing="-0.02em">
                  JM
                </text>
                <text x={CX} y={CY + 14} textAnchor="middle" fill="var(--text-3)" fontSize="10" fontFamily="var(--font-geist-mono)" letterSpacing="0.14em">
                  {skills.length} NODES
                </text>
              </svg>

              {/* Category hubs */}
              {categories.map((c) => {
                const h = hubs.get(c.id)!;
                return (
                  <span
                    key={c.id}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em]"
                    style={{ left: `${r2((h.x / W) * 100)}%`, top: `${r2((h.y / H) * 100)}%`, color: catColor[c.id] }}
                  >
                    {t(c.label)}
                  </span>
                );
              })}

              {/* Skill nodes as real buttons */}
              {skills.map((s) => {
                const n = nodes.get(s.id)!;
                const on = lit?.has(s.id);
                const isFocus = focus?.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onMouseEnter={() => setHover(s.id)}
                    onFocus={() => setHover(s.id)}
                    onBlur={() => setHover(null)}
                    onClick={() => toggle(s.id)}
                    aria-pressed={selected === s.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] transition-[background-color,border-color,color,opacity,transform] duration-300 lg:text-xs"
                    style={{
                      left: `${r2((n.x / W) * 100)}%`,
                      top: `${r2((n.y / H) * 100)}%`,
                      borderColor: isFocus ? catColor[s.category] : on ? `${catColor[s.category]}88` : "var(--line-strong)",
                      background: isFocus ? catColor[s.category] : "rgba(16,17,22,0.92)",
                      color: isFocus ? "#0b0b10" : on ? "var(--text)" : "var(--text-2)",
                      opacity: lit && !on ? 0.35 : 1,
                      transform: `translate(-50%, -50%) scale(${isFocus ? 1.08 : 1})`,
                    }}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Chips (mobile) */}
          <div className="space-y-5 md:hidden">
            {categories.map((c) => (
              <div key={c.id}>
                <p className="eyebrow mb-2.5" style={{ color: catColor[c.id] }}>
                  {t(c.label)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skills
                    .filter((s) => s.category === c.id)
                    .map((s) => {
                      const on = selected === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(s.id)}
                          className="rounded-full border px-3 py-1.5 text-[13px] transition-colors"
                          style={{
                            borderColor: on ? catColor[s.category] : "var(--line-strong)",
                            background: on ? catColor[s.category] : "transparent",
                            color: on ? "#0b0b10" : "var(--text)",
                          }}
                        >
                          {s.name}
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <Detail skill={focus} onClose={() => { setSelected(null); setHover(null); }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
