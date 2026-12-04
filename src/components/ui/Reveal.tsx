"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode, ElementType } from "react";
import { fadeUp, maskUp } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: ElementType;
  amount?: number;
};

/** Scroll-triggered reveal. Content is always in the DOM, so nothing is hidden from readers. */
export function Reveal({ children, className, variants = fadeUp, delay = 0, amount = 0.25 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/** Line-by-line headline reveal through an overflow mask. */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  animateOnMount = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  animateOnMount?: boolean;
}) {
  const trigger = animateOnMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <motion.span
      className={className}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className={["block", lineClassName].filter(Boolean).join(" ")} variants={maskUp}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
