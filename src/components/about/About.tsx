"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { site } from "@/lib/site";
import { Reveal, MaskLines } from "@/components/ui/Reveal";
import { stagger, fadeUp } from "@/lib/motion";

export function About() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -60]);

  const meta = [
    { k: t(ui.about.metaLocation), v: site.location },
    { k: t(ui.about.metaStudy), v: t(ui.about.metaStudyValue) },
    { k: t(ui.about.metaLanguages), v: t(ui.about.metaLanguagesValue) },
    { k: t(ui.about.metaTimezone), v: t(ui.about.metaTimezoneValue) },
  ];

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="font-mono text-[11px] text-accent">01</span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="eyebrow">{t(ui.about.eyebrow)}</span>
        </Reveal>

        <h2 id="about-title" className="display text-[clamp(2.8rem,8vw,8.4rem)] text-ink">
          <MaskLines
            lines={[
              t(ui.about.title1),
              <span key="2" className="serif-accent text-ink-2">
                {t(ui.about.title2)}
              </span>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-8">
          {/* Lead + body */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[clamp(1.25rem,2.1vw,1.85rem)] leading-[1.35] tracking-[-0.015em] text-ink">{t(ui.about.p1)}</p>
            </Reveal>
            <div className="mt-10 grid gap-6 text-base leading-relaxed text-ink-2 md:grid-cols-2 md:gap-10">
              <Reveal delay={0.05}>
                <p>{t(ui.about.p2)}</p>
              </Reveal>
              <Reveal delay={0.12}>
                <p>{t(ui.about.p3)}</p>
              </Reveal>
            </div>
          </div>

          {/* Index card */}
          <motion.aside style={{ y: drift }} className="lg:col-span-4 lg:col-start-9">
            <Reveal className="rounded-3xl border border-line bg-bg-2/80 p-6 md:p-8">
              <dl className="divide-y divide-line">
                {meta.map((m) => (
                  <div key={m.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4 first:pt-0 last:pb-0">
                    <dt className="eyebrow pt-0.5 text-ink-3">{m.k}</dt>
                    <dd className="text-sm leading-relaxed text-ink">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </motion.aside>
        </div>

        {/* Values */}
        <div className="mt-24 md:mt-32">
          <Reveal className="mb-8 flex items-center justify-between border-b border-line pb-4">
            <h3 className="eyebrow">{t(ui.about.principles)}</h3>
            <span className="font-mono text-[11px] text-ink-3">04</span>
          </Reveal>
          <motion.ol
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {ui.about.values.map((v, i) => (
              <motion.li
                key={v.title.en}
                variants={fadeUp}
                className="group relative bg-bg p-6 transition-colors duration-500 hover:bg-bg-2 md:p-8"
              >
                <span className="font-mono text-[11px] text-ink-3 transition-colors group-hover:text-accent">0{i + 1}</span>
                <p className="mt-10 text-xl font-medium tracking-tight text-ink md:mt-16">{t(v.title)}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{t(v.body)}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100 md:inset-x-8"
                />
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
