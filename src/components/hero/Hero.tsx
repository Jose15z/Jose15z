"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { site } from "@/lib/site";
import { ease } from "@/lib/motion";
import { MaskLines } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { scrollToTarget } from "@/components/layout/SmoothScroll";
import { SystemsField } from "./SystemsField";

const appear = (delay: number) => ({
  initial: { opacity: 0, y: 18, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.9, ease: ease.out, delay },
});

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);

  // Pointer parallax (desktop pointers only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 20 });
  const sy = useSpring(py, { stiffness: 80, damping: 20 });
  const cardX = useTransform(sx, (v) => v * 10);
  const cardY = useTransform(sy, (v) => v * 10);
  const imgX = useTransform(sx, (v) => v * -16);
  const imgY = useTransform(sy, (v) => v * -16);
  const glowX = useTransform(sx, (v) => `${50 + v * 18}%`);
  const glowY = useTransform(sy, (v) => `${45 + v * 18}%`);

  // Scroll-linked exit: the headline drifts up, the portrait sinks back.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.9]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const [l2first, ...l2rest] = t(ui.hero.line2).split(" ");

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onMove}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--nav-h)]"
    >
      {/* Background: systems field + grid + one restrained glow */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <SystemsField className="absolute inset-0 h-full w-full opacity-90" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-40" />
        <motion.div
          className="absolute h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[120px]"
          style={{
            left: glowX,
            top: glowY,
            background: "radial-gradient(circle, rgba(139,124,255,0.28), rgba(90,169,255,0.06) 55%, transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 pb-10 pt-10 md:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-6">
        {/* Copy */}
        <motion.div style={{ y: titleY, opacity: fade }} className="relative lg:col-span-7">
          <motion.div {...appear(0.15)} className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg-2/70 py-1.5 pl-3 pr-3.5 backdrop-blur">
              <span className="pulse-dot relative h-2 w-2 rounded-full bg-[var(--ok)] text-[var(--ok)]" />
              <span className="text-[13px] text-ink">{t(ui.hero.available)}</span>
            </span>
            <span className="eyebrow">{t(ui.hero.label)}</span>
          </motion.div>

          <h1 className="text-ink">
            <motion.span {...appear(0.25)} className="mb-5 block text-lg font-normal tracking-tight text-ink-2 md:text-xl">
              {t(ui.hero.greeting)} <span className="text-ink">{site.name}</span>
            </motion.span>
            <span className="display block text-[clamp(3.1rem,7.6vw,8.4rem)]">
              <MaskLines
                animateOnMount
                delay={0.35}
                stagger={0.11}
                lines={[
                  t(ui.hero.line1),
                  <>
                    <span className="serif-accent pr-[0.06em] text-accent">{l2first}</span> {l2rest.join(" ")}
                  </>,
                  t(ui.hero.line3),
                ]}
              />
            </span>
          </h1>

          <motion.p {...appear(0.95)} className="mt-7 max-w-[34rem] text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-ink-2">
            {t(ui.hero.body)}
          </motion.p>

          <motion.div {...appear(1.1)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("work");
                }}
                className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-ink px-5 text-[14px] sm:h-13 sm:px-7 sm:text-[15px] font-medium text-[#0b0b10] transition-shadow duration-300 hover:shadow-[0_0_0_6px_rgba(139,124,255,0.2),0_18px_50px_-12px_rgba(139,124,255,0.7)]"
              >
                <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-full" />
                <span className="relative">{t(ui.hero.explore)}</span>
                <ArrowDown size={17} className="relative transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("contact");
                }}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] sm:h-13 sm:px-7 sm:text-[15px] font-medium text-ink transition-colors duration-300 hover:border-accent/70 hover:bg-accent/10"
              >
                {t(ui.hero.contact)}
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: site.github, label: "GitHub", icon: <GithubIcon size={18} /> },
                { href: site.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={17} /> },
                { href: site.resume, label: t(ui.nav.resume), icon: <FileText size={18} strokeWidth={1.6} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-ink-2 transition-colors duration-300 hover:bg-surface hover:text-ink"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div style={{ scale: photoScale }} className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none lg:pl-6">
          <motion.figure style={{ x: cardX, y: cardY }} className="relative">
            {/* Registration marks */}
            <span aria-hidden className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-line-strong" />
            <span aria-hidden className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-line-strong" />

            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0% round 28px)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
              transition={{ duration: 1.5, ease: ease.inOut, delay: 0.45 }}
              className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-surface lg:aspect-auto lg:h-[min(66vh,640px)]"
            >
              <motion.div
                initial={{ scale: 1.25 }}
                animate={{ scale: 1.08 }}
                transition={{ duration: 2.2, ease: ease.out, delay: 0.45 }}
                style={{ x: imgX, y: imgY }}
                className="absolute inset-0"
              >
                <Image
                  src={site.photo}
                  alt={t(ui.hero.photoAlt)}
                  fill
                  preload
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover object-[42%_30%]"
                />
              </motion.div>
              {/* Edge vignette keeps the focus on the subject and blends into the page. */}
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_42%_32%,transparent_42%,rgba(8,9,13,0.75)_100%)]" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/90 to-transparent" />
              <div aria-hidden className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10" />

              <motion.div {...appear(1.4)} className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="rounded-2xl border border-white/10 bg-bg/60 px-3.5 py-2.5 backdrop-blur-md">
                  <p className="text-[13px] font-medium text-ink">{site.role}</p>
                  <p className="text-xs text-ink-2">{t(ui.hero.remote)}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-bg/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2 backdrop-blur-md">
                  {site.timezone}
                </span>
              </motion.div>
            </motion.div>

            <motion.figcaption {...appear(1.5)} className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
              <span>{t(ui.hero.figure)}</span>
              <span>{site.coordinates}</span>
            </motion.figcaption>
          </motion.figure>
        </motion.div>
      </div>

      {/* Meta strip */}
      <motion.div
        {...appear(1.6)}
        className="mx-auto hidden w-full max-w-[1440px] grid-cols-12 items-end gap-8 px-8 pb-8 md:grid"
      >
        <dl className="col-span-8 grid grid-cols-3 gap-8 border-t border-line pt-5">
          <div>
            <dt className="eyebrow mb-2 text-ink-3">{t(ui.hero.base)}</dt>
            <dd className="text-sm text-ink">{site.location}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-2 text-ink-3">{t(ui.hero.focus)}</dt>
            <dd className="text-sm text-ink">{t(ui.hero.focusValue)}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-2 text-ink-3">GitHub</dt>
            <dd className="text-sm">
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 text-ink">
                @Jose15z <ArrowUpRight size={13} aria-hidden />
              </a>
            </dd>
          </div>
        </dl>
        <div className="col-span-4 flex justify-end">
          <button
            type="button"
            onClick={() => scrollToTarget("about")}
            className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2 hover:text-ink"
          >
            {t(ui.hero.scroll)}
            <span className="relative flex h-10 w-6 justify-center rounded-full border border-line-strong">
              <motion.span
                className="mt-2 h-2 w-0.5 rounded-full bg-ink"
                animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
