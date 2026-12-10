"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import type { Project } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { ease, stagger, fadeUp } from "@/lib/motion";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/Icons";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { Lightbox } from "./Lightbox";

const appear = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: ease.out, delay },
});

function Block({ index, title, children, id }: { index: string; title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="grid gap-8 border-t border-line py-16 md:py-24 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
          <p className="font-mono text-[11px] text-accent">{index}</p>
          <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">{title}</h2>
        </div>
      </Reveal>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const desktop = project.gallery.map((g, i) => ({ g, i })).filter((x) => x.g.device === "desktop");
  const mobile = project.gallery.map((g, i) => ({ g, i })).filter((x) => x.g.device === "mobile");

  const minigames = project.minigames ?? [];
  // The lightbox walks the gallery first, then the minigame captures.
  const lightboxImages = [...project.gallery, ...minigames.map((m) => m.image)];
  const hasGallery = project.gallery.length > 0;
  const num = (i: number) => String(i).padStart(2, "0");

  return (
    <article className="relative">
      {/* Header */}
      <header className="relative overflow-hidden pt-[calc(var(--nav-h)+48px)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid mask-radial absolute inset-0 opacity-40" />
          <div
            className="absolute left-[70%] top-0 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full opacity-30 blur-[110px]"
            style={{ background: `radial-gradient(circle, ${project.accent}, transparent 65%)` }}
          />
        </div>

        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <motion.div {...appear(0.05)}>
            <Link href="/#work" className="group inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink">
              <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden />
              {t(ui.caseStudy.back)}
            </Link>
          </motion.div>

          <motion.div {...appear(0.12)} className="mt-12 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span style={{ color: project.accent }}>{project.number}</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="text-ink-2">{t(project.category)}</span>
          </motion.div>

          <h1 className="display mt-6 text-[clamp(3.2rem,11vw,11rem)] text-ink">
            <MaskLines animateOnMount delay={0.15} lines={[project.name]} />
          </h1>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <motion.p {...appear(0.35)} className="text-[clamp(1.2rem,2vw,1.6rem)] leading-snug tracking-[-0.015em] text-ink lg:col-span-7">
              {t(project.tagline)}
            </motion.p>
            <motion.dl {...appear(0.45)} className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm lg:col-span-4 lg:col-start-9">
              <div className="col-span-2">
                <dt className="eyebrow mb-1.5 text-ink-3">{t(ui.caseStudy.context)}</dt>
                <dd className="text-ink">{t(project.context)}</dd>
              </div>
              <div>
                <dt className="eyebrow mb-1.5 text-ink-3">{t(ui.caseStudy.role)}</dt>
                <dd className="text-ink">{t(project.role)}</dd>
              </div>
              <div>
                <dt className="eyebrow mb-1.5 text-ink-3">{t(ui.caseStudy.year)}</dt>
                <dd className="text-ink">{project.year}</dd>
              </div>
            </motion.dl>
          </div>

          <motion.div {...appear(0.55)} className="mt-10 flex flex-wrap items-center gap-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-[#0b0b10] transition-shadow hover:shadow-[0_0_0_5px_rgba(139,124,255,0.22)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1f9d55]" aria-hidden />
                {project.liveLabel ? t(project.liveLabel) : t(ui.work.live)}
                <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm text-ink transition-colors hover:border-accent/70 hover:bg-accent/10"
            >
              <GithubIcon size={16} />
              {t(ui.work.code)}
            </a>
            )}
            {project.extraLinks?.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-ink-2 transition-colors hover:border-accent/70 hover:text-ink"
              >
                {t(l.label)}
                <ArrowUpRight size={14} aria-hidden />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Hero shot */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: ease.out, delay: 0.5 }}
          className="mx-auto mt-16 max-w-[1200px] px-5 md:mt-24 md:px-8"
        >
          <ProjectVisual project={project} priority />
        </motion.div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        {/* Facts */}
        <motion.dl
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-28 md:grid-cols-3"
        >
          {project.facts.map((f) => (
            <motion.div key={f.value + f.label.en} variants={fadeUp} className="bg-bg p-6 md:p-8">
              <dt className="sr-only">{t(f.label)}</dt>
              <dd>
                <span className="block text-[clamp(2.4rem,4.4vw,3.8rem)] font-semibold leading-none tracking-[-0.045em] text-ink">{f.value}</span>
                <span className="mt-3 block text-sm text-ink-2">{t(f.label)}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>

        <div className="mt-20 md:mt-28">
          <Block index={num(1)} title={t(ui.caseStudy.overview)}>
            <Reveal>
              <p className="text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-ink">{t(project.overview)}</p>
            </Reveal>
          </Block>

          <Block index={num(2)} title={t(ui.caseStudy.objective)}>
            <Reveal>
              <p className="border-l-2 pl-6 text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-ink" style={{ borderColor: project.accent }}>
                {t(project.objective)}
              </p>
            </Reveal>
          </Block>

          <Block index={num(3)} title={t(ui.caseStudy.approach)}>
            <motion.ol variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="divide-y divide-line border-y border-line">
              {project.approach.map((a, i) => (
                <motion.li key={i} variants={fadeUp} className="flex gap-6 py-5">
                  <span className="pt-1 font-mono text-[11px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-base leading-relaxed text-ink">{t(a)}</p>
                </motion.li>
              ))}
            </motion.ol>
          </Block>

          <Block index={num(4)} title={t(ui.caseStudy.architecture)}>
            <ArchitectureDiagram layers={project.architecture} accent={project.accent} />
          </Block>

          <Block index={num(5)} title={t(ui.caseStudy.implementation)}>
            <div className="grid gap-4 md:grid-cols-2">
              {project.implementation.map((d, i) => (
                <Reveal key={d.title.en} delay={i * 0.05} className={i === 0 && project.implementation.length % 2 === 1 ? "md:col-span-2" : undefined}>
                  <div className="h-full rounded-2xl border border-line bg-bg-2 p-6">
                    <h3 className="text-lg font-medium tracking-tight text-ink">{t(d.title)}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-2">{t(d.body)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Block>

          <Block index={num(6)} title={t(ui.caseStudy.technologies)}>
            <Reveal>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line-strong px-4 py-2 text-sm text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Block>

          {project.gallery.length > 0 && (
            <Block index={num(7)} title={t(ui.caseStudy.gallery)} id="gallery">
              <div className="grid gap-4 sm:grid-cols-2">
                {desktop.map(({ g, i }, k) => (
                  <Reveal key={g.src} delay={(k % 2) * 0.06} className={k === 0 || (k === desktop.length - 1 && desktop.length % 2 === 0) ? "sm:col-span-2" : undefined}>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      data-cursor="view"
                      data-cursor-label={t(ui.cursor.open)}
                      aria-label={`${t(ui.gallery.open)}: ${t(g.alt)}`}
                      className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-bg-2"
                    >
                      <span className="relative block" style={{ aspectRatio: `${g.width} / ${g.height}` }}>
                        <Image src={g.src} alt={t(g.alt)} fill sizes={k === 0 ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, 50vw"} className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                      </span>
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg/70 text-ink opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Expand size={15} aria-hidden />
                      </span>
                    </button>
                  </Reveal>
                ))}
                {mobile.length > 0 && (
                  <Reveal className="sm:col-span-2">
                    <div className="flex justify-center gap-4 rounded-2xl border border-line bg-bg-2 px-4 py-8 md:gap-10 md:py-12">
                      {mobile.map(({ g, i }) => (
                        <button
                          key={g.src}
                          type="button"
                          onClick={() => setOpen(i)}
                          data-cursor="view"
                          data-cursor-label={t(ui.cursor.open)}
                          aria-label={`${t(ui.gallery.open)}: ${t(g.alt)}`}
                          className="group w-[30%] max-w-[220px] rounded-[1.6rem] border border-white/10 bg-[#0b0c10] p-1 transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5"
                        >
                          <span className="relative block aspect-[900/1948] overflow-hidden rounded-[1.35rem]">
                            <Image src={g.src} alt={t(g.alt)} fill sizes="(min-width:1024px) 14vw, 30vw" className="object-cover object-top" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </Reveal>
                )}
              </div>
              {minigames.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-lg font-medium tracking-tight text-ink">
                    {t(ui.caseStudy.minigames)} <span className="font-mono text-sm text-ink-3">({minigames.length})</span>
                  </h3>
                  <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                    {minigames.map((m, k) => (
                      <li key={m.image.src}>
                        <button
                          type="button"
                          onClick={() => setOpen(project.gallery.length + k)}
                          data-cursor="view"
                          data-cursor-label={t(ui.cursor.open)}
                          aria-label={`${t(ui.gallery.open)}: ${t(m.image.alt)}`}
                          className="group block w-full overflow-hidden rounded-xl border border-line bg-bg-2 text-left"
                        >
                          <span className="relative block aspect-[16/10] bg-[#0b0c10]">
                            <Image src={m.image.src} alt={t(m.image.alt)} fill sizes="(min-width:1024px) 20vw, (min-width:768px) 30vw, 50vw" className="object-contain transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]" />
                          </span>
                          <span className="block px-3 py-2.5 text-sm text-ink">{m.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="mt-5 text-xs text-ink-3">{t(ui.caseStudy.screenshotsNote)}</p>
            </Block>
          )}

          <Block index={num(hasGallery ? 8 : 7)} title={t(ui.caseStudy.decisions)}>
            <motion.ul variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="space-y-4">
              {project.decisions.map((d) => (
                <motion.li key={d.title.en} variants={fadeUp} className="rounded-2xl border border-line p-6">
                  <h3 className="flex items-start gap-3 text-lg font-medium tracking-tight text-ink">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0" style={{ background: project.accent }} />
                    {t(d.title)}
                  </h3>
                  <p className="mt-3 pl-7 text-sm leading-relaxed text-ink-2">{t(d.body)}</p>
                </motion.li>
              ))}
            </motion.ul>
          </Block>
        </div>
      </div>

      {/* Next project */}
      <Link
        href={`/projects/${next.slug}`}
        data-cursor="view"
        data-cursor-label={t(ui.cursor.view)}
        className="group relative mt-10 block overflow-hidden border-t border-line"
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `radial-gradient(60% 120% at 50% 100%, ${next.accent}22, transparent 70%)` }}
        />
        <div className="relative mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-8 md:py-28">
          <div>
            <p className="eyebrow">{t(ui.caseStudy.next)}</p>
            <p className="display mt-5 text-[clamp(3rem,9vw,8rem)] text-ink transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-3">
              {next.name}
            </p>
            <p className="mt-4 text-ink-2">{t(next.category)}</p>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 group-hover:border-transparent group-hover:bg-ink group-hover:text-[#0b0b10]">
            <ArrowRight size={22} aria-hidden className="transition-transform duration-500 group-hover:-rotate-45" />
          </span>
        </div>
      </Link>

      <Lightbox images={lightboxImages} index={open} onClose={() => setOpen(null)} onIndex={setOpen} title={project.name} />
    </article>
  );
}
