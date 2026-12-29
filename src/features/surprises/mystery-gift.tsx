"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { openGift } from "@/animations/timelines";
import { swap } from "@/animations/variants";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";

/** Drawn on a 200 x 200 field. The data-* parts are moved by animations/timelines.ts. */
export function GiftBox() {
  return (
    <>
      <radialGradient id="gift-glow"><stop stopColor="#FFF6DC" /><stop offset="1" stopColor="#FFF6DC" stopOpacity="0" /></radialGradient>
      <circle data-glow cx="100" cy="46" r="96" fill="url(#gift-glow)" opacity="0" />
      <g data-treat opacity="0"><path d="M60 50C46 40 41 33 41 26a9 9 0 0 1 19-3 9 9 0 0 1 19 3c0 7-5 14-19 24z" fill="#B76E79" /></g>
      <g data-treat opacity="0"><path d="M100 20C78 4 71-7 71-18a15 15 0 0 1 29-5 15 15 0 0 1 29 5c0 11-7 22-29 38z" fill="#EFA7BC" /></g>
      <g data-treat opacity="0"><path d="M142 52C128 42 123 35 123 28a9 9 0 0 1 19-3 9 9 0 0 1 19 3c0 7-5 14-19 24z" fill="#D98497" /></g>
      <path d="M24 84H176V182Q176 190 168 190H32Q24 190 24 182Z" fill="#EFA7BC" /><path d="M126 84H176V182Q176 190 168 190H126Z" fill="#E594AC" />
      <rect x="86" y="84" width="28" height="106" fill="#B76E79" /><path d="M24 84H176V96H24Z" fill="#573B48" opacity=".14" />
      <g data-lid>
        <rect x="14" y="58" width="172" height="32" rx="6" fill="#F6C3D1" /><path d="M126 58H180Q186 58 186 64V84Q186 90 180 90H126Z" fill="#EFA7BC" /><rect x="86" y="58" width="28" height="32" fill="#B76E79" />
        <path d="M98 56C70 60 44 46 52 28S88 28 98 56Z" fill="#B76E79" /><path d="M102 56C130 60 156 46 148 28S112 28 102 56Z" fill="#9C5560" />
        <path d="M92 52C78 52 64 44 66 36S84 38 92 52Z" fill="#9C5560" /><path d="M108 52C122 52 136 44 134 36S116 38 108 52Z" fill="#7F4350" /><rect x="90" y="44" width="20" height="17" rx="7" fill="#D08C98" />
      </g>
    </>
  );
}

export function MysteryGift() {
  const { t, sfx } = useInvitation();
  const box = useRef<SVGSVGElement>(null);
  const timeline = useRef<ReturnType<typeof openGift> | null>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => () => { timeline.current?.kill(); }, []);

  const open = () => {
    if (timeline.current || !box.current) return;
    const svg = box.current;
    sfx("sparkle");
    timeline.current = openGift(svg as unknown as HTMLElement, () => { setOpened(true); heartsFrom(svg, 24); });
  };

  return (
    <div className="text-center">
      <button type="button" onClick={open} aria-label={t(ui.gift)} aria-disabled={opened} className="mx-auto mt-14 block w-64 max-w-full rounded-3xl">
        <svg ref={box} viewBox="0 0 200 200" className="block w-full overflow-visible" aria-hidden="true"><GiftBox /></svg>
      </button>
      <div aria-live="polite" className="mt-6 min-h-28">
        {opened && <motion.p variants={swap} initial="hidden" animate="show" className="mx-auto max-w-[36ch] font-hand text-2xl leading-normal">{t(invitation.secrets.gift)}</motion.p>}
      </div>
    </div>
  );
}
