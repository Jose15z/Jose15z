"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Award, ArrowUpRight, GraduationCap } from "lucide-react";
import { experience, education, certifications } from "@/data/experience";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { stagger, fadeUp } from "@/lib/motion";

export function Experience() {
  const { t } = useLang();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          id="experience-title"
          index="03"
          eyebrow={t(ui.experience.eyebrow)}
          lines={[t(ui.experience.title)]}
        />

        <ol ref={listRef} className="relative mt-16 md:mt-24">
          {/* Timeline rail */}
          <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(25%+7px)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent-2 md:left-[calc(25%+7px)]"
          />

          {experience.map((job) => (
            <li key={job.id} className="relative grid gap-6 pb-20 pl-10 last:pb-6 md:grid-cols-4 md:gap-8 md:pl-0">
              <Reveal className="md:pr-10 md:text-right">
                <p className="font-mono text-xs tabular-nums text-ink">
                  {t(job.start)} — {job.end ? t(job.end) : t(ui.experience.present)}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{t(job.type)}</p>
              </Reveal>

              <span aria-hidden className="absolute left-0 top-1 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-accent/60 bg-bg md:left-[25%]">
                <span className="h-[5px] w-[5px] rounded-full bg-accent" />
              </span>

              <div className="md:col-span-3 md:pl-12">
                <Reveal>
                  <h3 className="text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold leading-tight tracking-[-0.035em] text-ink">{t(job.role)}</h3>
                  <p className="mt-2 text-base text-ink-2">
                    {job.org}
                    {job.orgNote && <span className="text-ink-3"> · {t(job.orgNote)}</span>}
                  </p>
                  <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink">{t(job.summary)}</p>
                </Reveal>
                <motion.ul
                  variants={stagger(0.06)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="mt-8 grid max-w-3xl gap-x-10 gap-y-5 md:grid-cols-2"
                >
                  {job.points.map((pt, i) => (
                    <motion.li key={i} variants={fadeUp} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                      {t(pt)}
                    </motion.li>
                  ))}
                </motion.ul>
                <Reveal className="mt-8">
                  <ul className="flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-ink-2">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>

        <Reveal className="mt-10 md:ml-[25%] md:pl-12">
          <div className="flex flex-col gap-4 rounded-3xl border border-line bg-bg-2/70 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-accent">
                <GraduationCap size={20} strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <p className="eyebrow mb-1.5 text-ink-3">{t(ui.experience.education)}</p>
                <p className="text-lg font-medium tracking-tight text-ink">{t(education.degree)}</p>
                <p className="text-sm text-ink-2">{education.school}</p>
              </div>
            </div>
            <p className="font-mono text-xs text-ink-2 sm:text-right">{t(education.period)}</p>
          </div>
        </Reveal>

        {certifications.length > 0 && (
          <Reveal className="mt-4 md:ml-[25%] md:pl-12">
            <div className="rounded-3xl border border-line bg-bg-2/70 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-accent">
                  <Award size={20} strokeWidth={1.6} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow mb-1.5 text-ink-3">{t(ui.experience.certifications)}</p>
                  <ul className="divide-y divide-line">
                    {certifications.map((c) => (
                      <li key={c.id} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-lg font-medium tracking-tight text-ink">{t(c.name)}</p>
                          <p className="text-sm text-ink-2">
                            {c.issuer} · {t(c.issued)}
                            {c.expires && <span className="text-ink-3"> · {t(ui.experience.validUntil)} {t(c.expires)}</span>}
                          </p>
                        </div>
                        {c.url && (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="link"
                          className="inline-flex items-center gap-1 font-mono text-xs text-ink-2 transition-colors hover:text-accent"
                        >
                          {t(ui.experience.viewCertificate)}
                          <ArrowUpRight size={14} aria-hidden />
                        </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
