"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type FilterKey, type Project } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { ease } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/Icons";
import { scrollToTarget } from "@/components/layout/SmoothScroll";
import { ProjectVisual } from "./ProjectVisual";

type Filter = "all" | FilterKey;
const filterOrder: Filter[] = ["all", "fullstack", "backend", "ai", "data", "game"];

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { t } = useLang();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={`/projects/${project.slug}`}
        className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-[#0b0b10] transition-shadow duration-300 hover:shadow-[0_0_0_5px_rgba(139,124,255,0.22)]"
      >
        {t(ui.work.caseStudy)}
        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </Link>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm text-ink transition-colors hover:border-accent/70 hover:bg-accent/10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" aria-hidden />
          {project.liveLabel ? t(project.liveLabel) : t(ui.work.live)}
        </a>
      )}
      {project.repo && (
      <a
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t(ui.work.code)} — ${project.name}`}
        className={[
          "inline-flex h-11 items-center gap-2 rounded-full border border-line-strong text-sm text-ink-2 transition-colors hover:border-accent/70 hover:text-ink",
          compact ? "w-11 justify-center" : "px-4",
        ].join(" ")}
      >
        <GithubIcon size={16} />
        {!compact && t(ui.work.code)}
      </a>
      )}
    </div>
  );
}

function ProjectInfo({ project, heading = false }: { project: Project; heading?: boolean }) {
  const { t } = useLang();
  const Title = heading ? "h3" : "p";
  return (
    <div>
      <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span style={{ color: project.accent }}>{project.number}</span>
        <span className="h-px w-6 bg-line-strong" />
        <span className="text-ink-2">{t(project.category)}</span>
      </div>
      <Title className="text-[clamp(2.2rem,3.6vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink">{project.name}</Title>
      <p className="mt-5 max-w-md text-base leading-relaxed text-ink-2">{t(project.tagline)}</p>
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t(ui.work.stack)}>
        {project.stack.slice(0, 6).map((s) => (
          <li key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-ink-2">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

export function SelectedWork() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const list = useMemo(
    () => (filter === "all" ? featuredProjects : featuredProjects.filter((p) => p.filters.includes(filter))),
    [filter],
  );
  const [activeSlug, setActiveSlug] = useState<string | undefined>(list[0]?.slug);
  const active = list.find((p) => p.slug === activeSlug) ?? list[0];
  const stageRefs = useRef<Map<string, HTMLElement>>(new Map());

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: featuredProjects.length };
    for (const p of featuredProjects) for (const f of p.filters) c[f] = (c[f] ?? 0) + 1;
    return c;
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveSlug((e.target as HTMLElement).dataset.slug);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stageRefs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [list]);

  const activeIndex = Math.max(0, list.findIndex((p) => p.slug === active?.slug));

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          id="work-title"
          index="02"
          eyebrow={t(ui.work.eyebrow)}
          lines={[t(ui.work.title)]}
          aside={<p className="max-w-sm text-base leading-relaxed text-ink-2">{t(ui.work.body)}</p>}
        />

        {/* Filters */}
        <Reveal className="mt-12 md:mt-16">
          <div role="group" aria-label={t(ui.work.filterLabel)} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            {filterOrder.map((f) => {
              const on = filter === f;
              const count = counts[f] ?? 0;
              if (!count) return null;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(f);
                    const first = (f === "all" ? featuredProjects : featuredProjects.filter((p) => p.filters.includes(f)))[0];
                    setActiveSlug(first?.slug);
                  }}
                  className="relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-300"
                  style={{
                    borderColor: on ? "transparent" : "var(--line-strong)",
                    color: on ? "#0b0b10" : "var(--text-2)",
                  }}
                >
                  {on && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{t(ui.filters[f])}</span>
                  <span className="relative font-mono text-[10px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-16 lg:mt-6 lg:grid-cols-12 lg:gap-10">
          {/* Sticky index (desktop) */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-[calc(var(--nav-h)+28px)] flex h-[calc(100vh-var(--nav-h)-56px)] flex-col justify-between py-8">
              <AnimatePresence mode="wait">
                {active && (
                  <motion.div
                    key={active.slug}
                    initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                    transition={{ duration: 0.5, ease: ease.out }}
                  >
                    <ProjectInfo project={active} />
                  </motion.div>
                )}
              </AnimatePresence>

              <nav aria-label={t(ui.work.eyebrow)}>
                <ol className="space-y-0.5">
                  {list.map((p, i) => {
                    const on = i === activeIndex;
                    return (
                      <li key={p.slug}>
                        <button
                          type="button"
                          onClick={() => scrollToTarget(`stage-${p.slug}`)}
                          className="group flex w-full items-center gap-3 py-1.5 text-left text-sm"
                        >
                          <span className="font-mono text-[10px] transition-colors" style={{ color: on ? p.accent : "var(--text-3)" }}>
                            {p.number}
                          </span>
                          <span className="relative h-px flex-none overflow-hidden bg-line-strong transition-[width] duration-500 ease-[var(--ease-out)]" style={{ width: on ? 40 : 14 }}>
                            <span className="absolute inset-0" style={{ background: on ? p.accent : "transparent" }} />
                          </span>
                          <span className={on ? "text-ink" : "text-ink-3 transition-colors group-hover:text-ink-2"}>{p.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Stages */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.length === 0 && (
                <p className="py-20 text-ink-2">{t(ui.work.empty)}</p>
              )}
              {list.map((p, i) => (
                <motion.article
                  key={p.slug}
                  id={`stage-${p.slug}`}
                  data-slug={p.slug}
                  ref={(el) => {
                    if (el) stageRefs.current.set(p.slug, el);
                    else stageRefs.current.delete(p.slug);
                  }}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6, ease: ease.out }}
                  aria-labelledby={`title-${p.slug}`}
                  className="flex flex-col justify-center gap-10 border-b border-line py-14 first:pt-4 last:border-b-0 lg:min-h-[88vh] lg:py-20"
                >
                  <h3 id={`title-${p.slug}`} className="hidden lg:block sr-only">
                    {p.name}
                  </h3>
                  <Link
                    href={`/projects/${p.slug}`}
                    data-cursor="view"
                    data-cursor-label={t(ui.cursor.view)}
                    aria-label={`${t(ui.work.caseStudy)} — ${p.name}`}
                    className="group block rounded-2xl"
                  >
                    <div className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.015]">
                      <ProjectVisual project={p} priority={i === 0} />
                    </div>
                  </Link>
                  <div className="lg:hidden">
                    <ProjectInfo project={p} heading />
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
