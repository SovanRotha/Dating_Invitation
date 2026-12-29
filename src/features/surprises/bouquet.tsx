"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { swap } from "@/animations/variants";
import { Leaf } from "@/components/art/bloom";
import { Button } from "@/components/ui/button";
import { invitation } from "@/config/invitation";
import type { FlowerKind } from "@/config/types";
import { ui } from "@/config/ui";
import { heartsFrom } from "@/lib/confetti";
import { useInvitation } from "@/providers/invitation-provider";
import { FlowerHead } from "./flowers";

/** Where each new flower goes, from the back of the bouquet to the front. */
const SPOTS: [number, number, number][] = [[200, 70, 0], [135, 90, -14], [265, 90, 14], [85, 135, -26], [315, 135, 26], [168, 140, -6], [234, 140, 8], [128, 190, -14], [272, 190, 14]];

export function Bouquet() {
  const { t, sfx } = useInvitation();
  const [flowers, setFlowers] = useState<FlowerKind[]>([]);
  const full = flowers.length === SPOTS.length;

  const add = (kind: FlowerKind, target: Element) => {
    if (full) return;
    const last = flowers.length + 1 === SPOTS.length;
    setFlowers([...flowers, kind]);
    sfx(last ? "chime" : "pop");
    if (last) heartsFrom(target, 26);
  };

  return (
    <div className="text-center">
      <svg viewBox="0 0 400 410" className="mx-auto block w-full max-w-sm" aria-hidden="true">
        {[[-46, 1.5], [46, 1.5], [-22, 1.9], [22, 1.9]].map(([turn = 0, size = 1], i) => <g key={turn} transform={`translate(200 270) rotate(${turn}) scale(${size})`}><Leaf dark={i % 2 === 0} /></g>)}
        <path d="M60 170Q200 120 340 170L226 340H174Z" fill="#F6C3D1" />
        {SPOTS.map(([x, y, turn], i) => {
          const kind = flowers[i];
          return kind && (
            <motion.g key={i} initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 160, damping: 13 }}>
              <path d={`M${x} ${y}Q${(x + 200) / 2} ${y + 90} 200 330`} fill="none" stroke="#7F9A80" strokeWidth="5" />
              <g transform={`translate(${x} ${y}) rotate(${turn}) scale(1.05)`}><FlowerHead kind={kind} /></g>
            </motion.g>
          );
        })}
        <path d="M60 170Q96 236 200 254L174 340Z" fill="#FCE7EF" /><path d="M340 170Q304 236 200 254L226 340Z" fill="#F9D5E0" /><path d="M200 254L174 340H226Z" fill="#F3B6C8" />
        <path d="M174 340L150 402H250L226 340Z" fill="#F6C3D1" />
        <motion.g initial={false} animate={{ opacity: full ? 1 : 0.35, scale: full ? 1 : 0.85 }}>
          <path d="M198 338C172 322 146 326 150 342S182 352 198 342Z" fill="#B76E79" /><path d="M202 338C228 322 254 326 250 342S218 352 202 342Z" fill="#9C5560" /><path d="M196 342L180 384L194 378ZM204 342L220 384L206 378Z" fill="#B76E79" /><circle cx="200" cy="340" r="9" fill="#9C5560" />
        </motion.g>
      </svg>
      <div aria-live="polite" className="mt-3 min-h-16">
        {full ? <motion.p variants={swap} initial="hidden" animate="show" className="font-hand text-2xl leading-normal">{t(invitation.secrets.bouquet)}</motion.p> : <p>{t(ui.bouquetCount, { n: flowers.length, total: SPOTS.length })}</p>}
      </div>
      {full ? <Button className="mt-3" onClick={() => setFlowers([])}>{t(ui.startAgain)}</Button> : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {invitation.bouquetFlowers.map((f) => (
            <button key={f.kind} type="button" onClick={(e) => add(f.kind, e.currentTarget)} className="card p-3 leading-snug transition hover:-translate-y-0.5 active:scale-95">
              <svg viewBox="-60 -72 120 124" className="mx-auto h-16" aria-hidden="true"><FlowerHead kind={f.kind} /></svg>
              <span className="mt-1 block font-medium">{t(f.name)}</span><span className="block text-sm">{t(f.meaning)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
