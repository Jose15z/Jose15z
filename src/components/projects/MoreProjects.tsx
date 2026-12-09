"use client";

import type React from "react";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { moreProjects } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/ui/Icons";

export function MoreProjects() {
  const { t } = useLang();
  return (
    <section aria-labelledby="more-title" className="relative pb-24 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <h2 id="more-title" className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.035em] text-ink">
              {t(ui.more.title)}
            </h2>
            <p className="mt-2 text-ink-2">{t(ui.more.body)}</p>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {moreProjects.map((p) => (
            <Reveal key={p.slug} className="lg:col-span-8">
              <article className="group relative grid overflow-hidden rounded-3xl border border-line bg-bg-2 md:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]">
                  {p.cover && (
                    <Image
                      src={p.cover.src}
                      alt={t(p.cover.alt)}
                      fill
                      sizes="(min-width: 1024px) 32vw, 100vw"
                      className="object-cover object-left-top transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
                    />
                  )}
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-transparent to-bg-2/40" />
                </div>
                <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: p.accent }}>
                      {p.number} · {t(p.category)}
                    </p>
                    <h3 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink">
                      <Link
                        href={`/projects/${p.slug}`}
                        data-cursor="view"
                        data-cursor-label={t(ui.cursor.view)}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-2">{t(p.tagline)}</p>
                    <p className="mt-3 text-xs text-ink-3">{t(p.context)}</p>
                  </div>
                  <div className="relative z-10 flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-ink">
                      {t(ui.work.caseStudy)}
                      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="flex-1" />
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm text-ink hover:border-accent/70">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" aria-hidden />
                        {p.liveLabel ? t(p.liveLabel) : t(ui.work.live)}
                      </a>
                    )}
                    {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t(ui.work.code)} — ${p.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink-2 hover:border-accent/70 hover:text-ink"
                    >
                      <GithubIcon size={16} />
                    </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* The GitHub tile stays in the right column next to every card, however many there are. */}
          <div
            className="lg:col-span-4 lg:col-start-9 lg:[grid-row:1/span_var(--rows)]"
            style={{ "--rows": moreProjects.length } as React.CSSProperties}
          >
          <Reveal className="h-full" delay={0.1}>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-line-strong p-6 transition-colors duration-500 hover:border-accent/60 hover:bg-accent/[0.05] md:p-8"
            >
              <GithubIcon size={28} className="text-ink-2 transition-colors group-hover:text-ink" />
              <div>
                <p className="text-xl font-medium tracking-tight text-ink">{t(ui.more.github)}</p>
                <p className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-ink-2">
                  github.com/Jose15z
                  <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </p>
              </div>
            </a>
          </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
