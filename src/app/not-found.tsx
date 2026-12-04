"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="relative flex min-h-[80svh] flex-col items-start justify-center px-5 pt-[var(--nav-h)] md:px-8">
      <div aria-hidden className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)] text-ink">{t(ui.notFound.title)}</h1>
        <p className="mt-6 text-lg text-ink-2">{t(ui.notFound.body)}</p>
        <Link href="/" className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-[#0b0b10]">
          <ArrowLeft size={16} aria-hidden /> {t(ui.notFound.home)}
        </Link>
      </div>
    </section>
  );
}
