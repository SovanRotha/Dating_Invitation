"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { useInvitation } from "@/providers/invitation-provider";

const fortunes = invitation.secrets.fortunes;

/** Half of a folded cookie. The jagged edge is on 0. */
export function CookieHalf({ side }: { side: "left" | "right" }) {
  return (
    <g transform={side === "right" ? "scale(-1 1)" : undefined}>
      <path d="M0-52C-52-62-104-30-108 18C-110 46-84 58-62 44C-44 33-34 18-20 16Q-8 14 0 20L-7 4L4-10L-6-26L3-40Z" fill={side === "left" ? "#E9AE6C" : "#DE9D58"} />
      <path d="M-98 14C-92-20-58-44-14-44" fill="none" stroke="#F8D3A2" strokeWidth="7" strokeLinecap="round" />
      <path d="M-84 42C-62 34-48 8-20 8" fill="none" stroke="#BE7B3B" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function FortuneCookie() {
  const { t, sfx } = useInvitation();
  const [at, setAt] = useState(() => Math.floor(Math.random() * fortunes.length));
  const [cracked, setCracked] = useState(false);
  const fortune = fortunes[at];
  const spring = { type: "spring", stiffness: 120, damping: 14 } as const;

  const another = () => {
    if (fortunes.length > 1) setAt((at + 1 + Math.floor(Math.random() * (fortunes.length - 1))) % fortunes.length);
    setCracked(false);
  };

  return (
    <div className="text-center">
      <button type="button" aria-label={t(ui.fortune)} aria-disabled={cracked} onClick={() => { if (!cracked) { sfx("crack"); setCracked(true); } }} className="mx-auto block w-full max-w-md rounded-3xl">
        <svg viewBox="-190 -90 380 180" className="block w-full overflow-visible" aria-hidden="true">
          <ellipse cy="66" rx={cracked ? 150 : 100} ry="10" fill="#B76E79" opacity=".18" />
          <motion.g initial={false} animate={cracked ? { x: -62, rotate: -16 } : { x: 3, rotate: 0 }} transition={spring}><CookieHalf side="left" /></motion.g>
          <motion.g initial={false} animate={cracked ? { x: 62, rotate: 16 } : { x: -3, rotate: 0 }} transition={spring}><CookieHalf side="right" /></motion.g>
        </svg>
      </button>
      <div aria-live="polite" className="min-h-44">
        {cracked && fortune && (
          <>
            <motion.p initial={{ opacity: 0, scaleX: 0.1, y: -40 }} animate={{ opacity: 1, scaleX: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }} className="mx-auto max-w-md border-y-2 border-primary bg-white px-6 py-4 font-hand text-2xl leading-normal shadow-soft">{t(fortune)}</motion.p>
            <Button className="mt-5" onClick={another}>{t(ui.anotherCookie)}</Button>
          </>
        )}
      </div>
    </div>
  );
}
