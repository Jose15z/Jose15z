import Image from "next/image";
import type { ReactNode } from "react";

/** Minimal browser chrome — just enough to read as "a web app", never a fake terminal. */
export function BrowserFrame({
  src,
  alt,
  host,
  sizes = "(min-width: 1024px) 60vw, 92vw",
  className,
  preload,
}: {
  src: string;
  alt: string;
  host?: string;
  sizes?: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <div
      className={[
        "overflow-hidden rounded-[14px] border border-white/10 bg-[#0e0f14] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]",
        className,
      ].join(" ")}
    >
      <div className="flex h-8 items-center gap-3 border-b border-white/[0.06] px-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        {host && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.05] px-3 py-0.5 font-mono text-[10px] text-ink-3">
            {host}
          </span>
        )}
        <span className="w-10" aria-hidden />
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function PhoneFrame({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 16vw, 36vw",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={[
        "rounded-[2rem] border border-white/12 bg-[#0b0c10] p-[5px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]",
        className,
      ].join(" ")}
    >
      <div className="relative aspect-[900/1948] overflow-hidden rounded-[1.65rem]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink backdrop-blur-md",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
