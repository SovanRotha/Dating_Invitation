"use client";

import { motion } from "framer-motion";
import { useInvitation } from "@/providers/invitation-provider";
import { ui } from "@/config/ui";

function Cat({ fill, shade, striped }: { fill: string; shade: string; striped?: boolean }) {
  return (
    <>
      <path d="M24-10C45 6 68 2 75-8C60-25 42-40 46-58C50-74 70-74 75-58" fill="none" stroke={fill} strokeWidth="9" strokeLinecap="round" />
      <path d="M-38 0C-44-45-24-62-22-92H22C24-62 44-45 38 0Q0 10-38 0z" fill={fill} />
      <path d="M-31-100Q-32-125-29-142Q-18-136-11-127Q0-130 11-127Q18-136 29-142Q32-125 31-100Q26-78 0-78T-31-100z" fill={fill} />
      {striped
        ? <path d="M0-124v16M-10-121v10M10-121v10M-14-58Q0-52 14-58M-18-40Q0-33 18-40M-20-22Q0-15 20-22" fill="none" stroke={shade} strokeWidth="5" strokeLinecap="round" />
        : <path d="M-14-84Q0-78 14-84L17-76Q0-69-17-76z" fill={shade} />}
    </>
  );
}

/** Two cats at sunset. When they are together, their tails make a heart. */
export function Cats({ together, className = "" }: { together: boolean; className?: string }) {
  const { t } = useInvitation();
  const gap = together ? 82 : 135;
  const move = { type: "spring", stiffness: 50, damping: 12 } as const;
  return (
    <svg viewBox="120 40 560 340" role="img" aria-label={t(ui.catsAlt)} className={className}>
      <defs>
        <linearGradient id="cat-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F6B8C9" /><stop offset="1" stopColor="#FFE3CF" /></linearGradient>
        <linearGradient id="cat-sun" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFFDF6" /><stop offset="1" stopColor="#FFD9A8" /></linearGradient>
        <clipPath id="cat-frame"><rect x="120" y="40" width="560" height="340" rx="36" /></clipPath>
      </defs>
      <g clipPath="url(#cat-frame)">
        <rect x="120" y="40" width="560" height="340" fill="url(#cat-sky)" />
        <circle cx="400" cy="215" r="135" fill="url(#cat-sun)" />
        <g fill="#fff" opacity=".7"><path d="M150 130q8-24 34-20q14-24 42-9q26-5 32 29z" /><path d="M545 105q8-20 30-16q14-20 38-6q24-3 28 22z" /></g>
        <path d="M100 290Q220 225 370 275T700 250V400H100z" fill="#EFA7BC" />
        <path d="M100 325Q260 270 430 310T700 300V400H100z" fill="#D98497" />
        <path d="M100 365Q400 300 700 365V400H100z" fill="#9C5560" />
        <motion.path
          d="M400 112c-9-19-36-12-32 9c3 14 21 24 32 34c11-10 29-20 32-34c4-21-23-28-32-9z" fill="#B76E79"
          initial={false} animate={{ opacity: together ? 1 : 0, scale: together ? 1 : 0.3 }} transition={{ delay: together ? 0.7 : 0, duration: 0.5 }}
        />
        <motion.g initial={false} animate={{ x: 400 - gap }} transition={move}><g transform="translate(0 345) scale(1.09)"><Cat fill="#573B48" shade="#EFA7BC" /></g></motion.g>
        <motion.g initial={false} animate={{ x: 400 + gap }} transition={move}><g transform="translate(0 345) scale(-1.09 1.09)"><Cat fill="#E59A6B" shade="#B96A40" striped /></g></motion.g>
      </g>
    </svg>
  );
}
