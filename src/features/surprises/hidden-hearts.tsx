"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { swap } from "@/animations/variants";
import { Garden } from "@/components/art/garden";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { celebrate, heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";
import { HEART } from "./tile-art";

const messages = invitation.secrets.hiddenHearts;
/** Position in percent, turn, colour: chosen to blend in with the petals around them. */
const PLACES: [number, number, number, string][] = [[15, 72, -30, "#C97F8C"], [84, 54, 20, "#F6C3D1"], [47, 82, 150, "#D98497"], [31, 45, 12, "#93AB90"], [68, 84, -18, "#FFF9F4"]];

export function HiddenHearts() {
  const { t, sfx } = useInvitation();
  const [found, setFound] = useState<number[]>([]);
  const total = Math.min(messages.length, PLACES.length);
  // Messages come in order, whichever heart she finds first.
  const message = messages[found.length - 1];

  const find = (i: number, target: Element) => {
    if (found.includes(i)) return;
    const now = [...found, i];
    setFound(now);
    if (now.length === total) { celebrate(); sfx("yes"); } else { heartsFrom(target); sfx("chime"); }
  };

  return (
    <div className="text-center">
      <div className="card relative aspect-[4/3] w-full overflow-hidden bg-linear-to-b from-blush to-[#F6C3D1]">
        <Garden className="absolute inset-0 h-full w-full" />
        {PLACES.slice(0, total).map(([x, y, turn, color], i) => {
          const on = found.includes(i);
          return (
            <button key={color} type="button" aria-label={t(ui.hiddenHeart, { n: i + 1 })} aria-pressed={on} onClick={(e) => find(i, e.currentTarget)}
              className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{ left: `${x}%`, top: `${y}%` }}>
              <motion.svg viewBox="-26 -28 52 52" className="w-7 sm:w-9" aria-hidden="true" initial={false} animate={{ rotate: on ? 0 : turn, scale: on ? 1.35 : 1 }}>
                <path d={HEART} fill={on ? "#B76E79" : color} stroke={on ? "#FFFFFF" : "#9C5560"} strokeWidth={on ? 3 : 1.2} />
              </motion.svg>
            </button>
          );
        })}
      </div>
      <p className="mt-4">{t(ui.heartsFound, { n: found.length, total })}</p>
      <div aria-live="polite" className="mt-1 min-h-20">
        <AnimatePresence mode="wait">
          {message && <motion.p key={found.length} variants={swap} initial="hidden" animate="show" exit="exit" className="font-hand text-2xl leading-normal">{t(message)}</motion.p>}
        </AnimatePresence>
      </div>
    </div>
  );
}
