"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { site } from "@/lib/site";
import { Monogram } from "@/components/ui/Monogram";
import { scrollToTarget } from "./SmoothScroll";

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Bogota", hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--"}</span>;
}

export function Footer() {
  const { t } = useLang();
  const links = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: t(ui.nav.resume), href: site.resume },
  ];
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 md:grid-cols-12 md:px-8">
        <div className="flex items-start gap-4 md:col-span-5">
          <Monogram size={36} className="shrink-0 text-ink" />
          <div>
            <p className="text-sm font-medium text-ink">{site.name}</p>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-ink-3">{t(ui.footer.built)}</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:col-span-4">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-u text-ink-2 hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-start justify-between gap-6 md:col-span-3 md:justify-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
            {t(ui.footer.local)} · Armenia <span className="text-ink-2"><LocalTime /></span>
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            aria-label={t(ui.footer.top)}
            className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink-2 transition-colors hover:border-accent hover:text-ink"
          >
            <ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
          </button>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] justify-between px-5 pb-8 font-mono text-[11px] text-ink-3 md:px-8">
        <span>© 2026 {site.name}</span>
        <span>{site.coordinates}</span>
      </div>
    </footer>
  );
}
