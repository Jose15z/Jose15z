"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { site } from "@/lib/site";
import { ease, stagger, fadeUp } from "@/lib/motion";
import { MaskLines, Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

type CopyState = "idle" | "copied" | "failed";

export function Contact() {
  const { t } = useLang();
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  const links = [
    { label: "GitHub", sub: "@Jose15z", href: site.github, icon: <GithubIcon size={18} /> },
    { label: "LinkedIn", sub: "Jose Manuel Rodriguez Ospina", href: site.linkedin, icon: <LinkedinIcon size={17} /> },
    { label: t(ui.contact.resume), sub: "PDF", href: site.resume, icon: <Download size={18} strokeWidth={1.7} /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pb-24 pt-24 md:pb-32 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
        <div className="absolute left-1/2 top-[38%] h-[70vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,124,255,0.22),rgba(90,169,255,0.05)_60%,transparent)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="font-mono text-[11px] text-accent">05</span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="eyebrow">{t(ui.contact.eyebrow)}</span>
        </Reveal>

        <h2 id="contact-title" className="display text-[clamp(2.9rem,9vw,9.4rem)] text-ink">
          <MaskLines
            lines={[
              t(ui.contact.title1),
              <span key="2" className="serif-accent text-accent">
                {t(ui.contact.title2)}
              </span>,
            ]}
          />
        </h2>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-ink-2">{t(ui.contact.body)}</p>
            </Reveal>

            <Reveal className="mt-10 flex flex-wrap items-center gap-3" delay={0.1}>
              <Magnetic strength={0.22}>
                <a
                  href={`mailto:${site.email}`}
                  className="group relative inline-flex h-16 items-center gap-3 overflow-hidden rounded-full bg-ink pl-7 pr-3 text-base font-medium text-[#0b0b10] transition-shadow duration-300 hover:shadow-[0_0_0_8px_rgba(139,124,255,0.18),0_20px_60px_-12px_rgba(139,124,255,0.75)]"
                >
                  <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-full" />
                  <span className="relative">{t(ui.contact.cta)}</span>
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0b0b10] text-ink transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-45">
                    <ArrowUpRight size={18} aria-hidden />
                  </span>
                </a>
              </Magnetic>

              <div className="flex min-w-0 items-center gap-1 rounded-full border border-line-strong bg-bg-2/70 p-1.5 pl-4 backdrop-blur">
                <Mail size={15} className="shrink-0 text-ink-3" aria-hidden />
                <span className="truncate px-1 font-mono text-[13px] text-ink select-all">{site.email}</span>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={t(ui.contact.copy)}
                  className="relative flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-surface-2 px-3.5 text-xs text-ink transition-colors hover:bg-accent hover:text-[#0b0b10]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {state === "copied" ? (
                      <motion.span key="ok" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.2, ease: ease.out }}>
                        <Check size={14} aria-hidden />
                      </motion.span>
                    ) : (
                      <motion.span key="cp" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.2, ease: ease.out }}>
                        <Copy size={14} aria-hidden />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="hidden sm:inline">{t(ui.contact.copy)}</span>
                </button>
              </div>
            </Reveal>

            <div role="status" aria-live="polite" className="mt-4 h-5 text-sm">
              <AnimatePresence>
                {state !== "idle" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={state === "copied" ? "text-[var(--ok)]" : "text-[#ff9a9a]"}
                  >
                    {state === "copied" ? t(ui.contact.copied) : t(ui.contact.copyFailed)}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <motion.ul
            variants={stagger(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="divide-y divide-line border-y border-line lg:col-span-5"
          >
            {links.map((l) => (
                <motion.li key={l.label} variants={fadeUp}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-5 transition-colors"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink-2 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#0b0b10]">
                      {l.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium tracking-tight text-ink">{l.label}</span>
                      <span className="block truncate text-sm text-ink-3">{l.sub}</span>
                    </span>
                    <ArrowUpRight size={18} className="text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                  </a>
                </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
