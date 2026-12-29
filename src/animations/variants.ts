import type { Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export const chapterTransition: Variants = {
  enter: (direction: number) => ({ opacity: 0, y: direction * 48 }),
  center: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  exit: (direction: number) => ({ opacity: 0, y: direction * -32, transition: { duration: 0.3, ease: "easeIn" } }),
};

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } };

export const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const swap: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease } },
  exit: { opacity: 0, scale: 0.98, y: -8, transition: { duration: 0.2 } },
};
