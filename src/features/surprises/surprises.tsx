"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import { useState, type ComponentType } from "react";
import { rise, stagger, swap } from "@/animations/variants";
import type { ChapterProps } from "@/components/layout/experience";
import { Button } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import type { Localized } from "@/config/types";
import { ui } from "@/config/ui";
import { useInvitation } from "@/providers/invitation-provider";
import { Bouquet } from "./bouquet";
import { Coupons } from "./coupons";
import { FortuneCookie } from "./fortune-cookie";
import { HiddenHearts } from "./hidden-hearts";
import { MysteryGift } from "./mystery-gift";
import { ScratchCard } from "./scratch-card";
import { TileArt, type SurpriseId } from "./tile-art";

const SURPRISES: { id: SurpriseId; name: Localized; lead: Localized; View: ComponentType }[] = [
  { id: "gift", name: ui.gift, lead: ui.giftLead, View: MysteryGift },
  { id: "scratch", name: ui.scratch, lead: ui.scratchLead, View: ScratchCard },
  { id: "bouquet", name: ui.bouquet, lead: ui.bouquetLead, View: Bouquet },
  { id: "coupons", name: ui.coupons, lead: ui.couponsLead, View: Coupons },
  { id: "fortune", name: ui.fortune, lead: ui.fortuneLead, View: FortuneCookie },
  { id: "hearts", name: ui.hearts, lead: ui.heartsLead, View: HiddenHearts },
];

export function Surprises({ go }: ChapterProps) {
  const { t, sfx, response, keepsakes, remember } = useInvitation();
  const [openId, setOpenId] = useState<SurpriseId | null>(null);
  const current = SURPRISES.find((s) => s.id === openId);
  const next = response === "accepted" ? { label: t(ui.surprisesNext), go: () => go("final") } : { label: t(ui.backToQuestion), go: () => go("question") };

  const open = (id: SurpriseId) => {
    sfx("pop");
    remember((k) => (k.surprises.includes(id) ? {} : { surprises: [...k.surprises, id] }));
    setOpenId(id);
    window.scrollTo({ top: 0 });
  };

  return (
    <Chapter wide title={t(current?.name ?? ui.surprisesTitle)} lead={t(current?.lead ?? ui.surprisesLead)} next={current ? undefined : next}>
      <AnimatePresence mode="wait">
        {current ? (
          <motion.div key={current.id} variants={swap} initial="hidden" animate="show" exit="exit" className="mx-auto max-w-2xl">
            <current.View />
            <div className="mt-8 text-center"><Button look="quiet" onClick={() => setOpenId(null)}><ArrowLeft size={18} aria-hidden />{t(ui.allSurprises)}</Button></div>
          </motion.div>
        ) : (
          <motion.ul key="shelf" variants={stagger} initial="hidden" animate="show" exit="hidden" className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {SURPRISES.map(({ id, name }) => (
              <motion.li key={id} variants={rise}>
                <button type="button" onClick={() => open(id)} className="card group h-full w-full p-3 pb-4 text-center transition hover:-translate-y-1 active:scale-[.97] sm:p-4">
                  <span className="block overflow-hidden rounded-[20px]"><TileArt id={id} /></span>
                  <span className="mt-3 block font-heading text-lg leading-snug sm:text-xl">{t(name)}</span>
                  {keepsakes.surprises.includes(id) && <span className="mt-1 inline-flex items-center gap-1 text-sm"><Check size={14} aria-hidden />{t(ui.opened)}</span>}
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </Chapter>
  );
}
