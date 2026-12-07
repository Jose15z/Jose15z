"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLang, type Lang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { site } from "@/lib/site";
import { Monogram } from "@/components/ui/Monogram";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { scrollToTarget, lockScroll, unlockScroll } from "./SmoothScroll";
import { ease } from "@/lib/motion";

export const sections = [
  { id: "home", label: ui.nav.home },
  { id: "about", label: ui.nav.about },
  { id: "work", label: ui.nav.projects },
  { id: "experience", label: ui.nav.experience },
  { id: "skills", label: ui.nav.skills },
  { id: "cv", label: ui.nav.cv },
  { id: "contact", label: ui.nav.contact },
] as const;

function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t(ui.nav.language)}
      className={["relative flex h-9 items-center rounded-full border border-line p-0.5 font-mono text-[11px]", className].join(" ")}
    >
      {(["en", "es"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className="relative z-10 h-full w-9 rounded-full uppercase tracking-wider transition-colors duration-300"
          style={{ color: lang === l ? "#0b0b10" : "var(--text-2)" }}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-ink"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navigation() {
  const { t } = useLang();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // Tuck the bar away while reading downward, bring it back on any upward intent.
    setHidden(y > 640 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });

  // Active-section tracking (home page only).
  useEffect(() => {
    if (!onHome) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!onHome) return; // let the Link navigate to /#id
    e.preventDefault();
    if (id === "home") scrollToTarget(0);
    else scrollToTarget(id);
    history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: ease.out, delay: onHome && !scrolled ? 0.9 : 0 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={[
            "mx-auto flex h-[var(--nav-h)] items-center justify-between gap-4 px-5 transition-[background-color,border-color,backdrop-filter] duration-500 md:px-8",
            scrolled || open ? "border-b border-line bg-bg/75 backdrop-blur-xl" : "border-b border-transparent",
          ].join(" ")}
        >
          <Link
            href="/"
            onClick={go("home")}
            className="group flex items-center gap-3 rounded-lg"
            aria-label={`${site.name} — ${t(ui.nav.home)}`}
          >
            <Monogram size={32} className="text-ink transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-[-8deg]" />
            <span className="hidden text-sm font-medium tracking-tight text-ink sm:block">
              {site.shortName}
              <span className="text-accent">.</span>
            </span>
          </Link>

          <nav aria-label={t(ui.nav.primary)} className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-bg-2/60 p-1 backdrop-blur-md">
              {sections.map((s) => {
                const isActive = onHome && active === s.id;
                return (
                  <li key={s.id}>
                    <Link
                      href={s.id === "home" ? "/" : `/#${s.id}`}
                      onClick={go(s.id)}
                      aria-current={isActive ? "true" : undefined}
                      className="relative block rounded-full px-4 py-2 text-[13px] transition-colors duration-300"
                      style={{ color: isActive ? "var(--text)" : "var(--text-2)" }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{t(s.label)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch className="hidden sm:flex" />
            <a
              href={site.resume}
              target="_blank"
              rel="noopener"
              className="group hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-medium text-[#0b0b10] transition-shadow duration-300 hover:shadow-[0_0_0_5px_rgba(139,124,255,0.22)] sm:inline-flex"
            >
              {t(ui.nav.resume)}
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t(ui.nav.close) : t(ui.nav.menu)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label={t(ui.nav.menu)}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: ease.inOut }}
            className="fixed inset-0 z-40 flex flex-col bg-bg px-6 pb-8 pt-[calc(var(--nav-h)+24px)] lg:hidden"
          >
            <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-50" />
            <nav aria-label={t(ui.nav.primary)} className="relative flex-1">
              <ul className="space-y-1">
                {sections.map((s, i) => (
                  <li key={s.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.7, ease: ease.out, delay: 0.18 + i * 0.05 }}
                    >
                      <Link
                        href={s.id === "home" ? "/" : `/#${s.id}`}
                        onClick={go(s.id)}
                        className="flex items-baseline gap-4 py-1.5 text-[clamp(2.4rem,11vw,3.6rem)] font-semibold tracking-[-0.04em] text-ink"
                      >
                        <span className="font-mono text-xs font-normal tracking-normal text-accent">0{i + 1}</span>
                        {t(s.label)}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: ease.out }}
              className="relative flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6"
            >
              <LangSwitch />
              <div className="flex items-center gap-2">
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-2">
                  <GithubIcon />
                </a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-2">
                  <LinkedinIcon />
                </a>
                <a href={site.resume} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-medium text-[#0b0b10]">
                  {t(ui.nav.resume)} <ArrowUpRight size={14} aria-hidden />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
