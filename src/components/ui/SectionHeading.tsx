"use client";

import type { ReactNode } from "react";
import { Reveal, MaskLines } from "./Reveal";

/** Numbered section header: index + eyebrow on a hairline, then a masked headline. */
export function SectionHeading({
  index,
  eyebrow,
  lines,
  aside,
  id,
}: {
  index: string;
  eyebrow: string;
  lines: ReactNode[];
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="font-mono text-[11px] text-accent">{index}</span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <h2 id={id} className="display text-[clamp(2.6rem,6.6vw,6rem)] text-ink">
          <MaskLines lines={lines} />
        </h2>
      </div>
      {aside && <Reveal className="md:col-span-4 md:pb-3" delay={0.15}>{aside}</Reveal>}
    </div>
  );
}
