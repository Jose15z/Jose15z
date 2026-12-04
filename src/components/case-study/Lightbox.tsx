"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { ui } from "@/data/translations";
import { ease } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/components/layout/SmoothScroll";

/**
 * Accessible gallery viewer: Esc closes, ←/→ navigate, swipe on touch,
 * focus moves into the dialog and returns to the opener on close.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
  title,
}: {
  images: ProjectImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  title: string;
}) {
  const { t } = useLang();
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDir(delta);
      onIndex((index + delta + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    lockScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        // Keep focus inside the dialog.
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  // Closed on the server and during hydration, so the portal only mounts client-side.
  if (!open) return null;
  const img = images[index];

  return createPortal(
    <AnimatePresence>
      {img && (
        <motion.div
          ref={dialogRef}
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — ${t(ui.caseStudy.gallery)}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#060709]/95 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <p className="font-mono text-xs tabular-nums text-ink-2" aria-live="polite">
              {index + 1} {t(ui.gallery.of)} {images.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t(ui.gallery.close)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink hover:bg-surface"
            >
              <X size={18} aria-hidden />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
            <AnimatePresence initial={false} mode="popLayout" custom={dir}>
              <motion.figure
                key={img.src}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.45, ease: ease.out }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="relative flex h-full w-full touch-pan-y flex-col items-center justify-center"
              >
                <div
                  className="relative w-full"
                  style={{
                    aspectRatio: `${img.width} / ${img.height}`,
                    maxHeight: "calc(100svh - 230px)",
                    maxWidth: `min(100%, calc((100svh - 230px) * ${img.width / img.height}))`,
                  }}
                >
                  <Image src={img.src} alt={t(img.alt)} fill sizes="90vw" className="rounded-xl object-contain" draggable={false} />
                </div>
                <figcaption className="mt-4 max-w-2xl text-center text-sm text-ink-2">{t(img.alt)}</figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t(ui.gallery.prev)}
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-bg/70 text-ink hover:bg-surface md:flex"
            >
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t(ui.gallery.next)}
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-bg/70 text-ink hover:bg-surface md:flex"
            >
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4 [scrollbar-width:none]">
            {images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  onIndex(i);
                }}
                aria-label={`${t(ui.gallery.open)} ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="relative h-14 shrink-0 overflow-hidden rounded-md border transition-[opacity,border-color]"
                style={{
                  width: im.device === "mobile" ? 28 : 88,
                  borderColor: i === index ? "var(--accent)" : "var(--line)",
                  opacity: i === index ? 1 : 0.5,
                }}
              >
                <Image src={im.src} alt="" fill sizes="88px" className="object-cover object-top" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
