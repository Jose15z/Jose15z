import type { Variants, Transition } from "motion/react";

/** Shared easing + timing so every animation speaks the same language. */
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const dur = {
  micro: 0.2,
  hover: 0.3,
  reveal: 0.7,
  section: 0.9,
};

export const spring: Transition = { type: "spring", stiffness: 260, damping: 26, mass: 0.6 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: dur.reveal, ease: ease.out } },
};

export const blurReveal: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: dur.reveal, ease: ease.out } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: dur.reveal, ease: ease.out } },
};

export const slideIn: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: dur.reveal, ease: ease.out } },
};

/** Text that rises out of a mask (wrap the element in an overflow-hidden parent). */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: dur.section, ease: ease.out } },
};

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease: ease.inOut } },
};

export const imageReveal: Variants = {
  hidden: { clipPath: "inset(8% 8% 8% 8% round 18px)", scale: 1.08, opacity: 0 },
  show: {
    clipPath: "inset(0% 0% 0% 0% round 18px)",
    scale: 1,
    opacity: 1,
    transition: { duration: 1.1, ease: ease.out },
  },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});
